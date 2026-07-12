#!/bin/bash
set -e

echo "Deploying PilatesHub..."

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

BACKUP_DIR="$HOME/backups"
mkdir -p "$BACKUP_DIR"

# ───────────────────────────────
# 1. Checks
# ───────────────────────────────
if [ ! -f ".env" ]; then
    echo -e "${RED}Missing .env file!${NC}"
    echo "Run: cp .env.example .env && nano .env"
    exit 1
fi

if grep -q "CHANGE_THIS_PASSWORD" .env; then
    echo -e "${RED}Default password found in .env!${NC}"
    exit 1
fi

# ───────────────────────────────
# 2. Database backup before deploy
# ───────────────────────────────
echo -e "${YELLOW}Creating database backup before deploy...${NC}"
BACKUP_FILE="$BACKUP_DIR/pilateshub_$(date +%Y%m%d_%H%M%S).sql.gz"
if docker exec pilateshub-postgres pg_dump -U "${DATABASE_USERNAME:-pilateshub_user}" "${DATABASE_NAME:-pilateshub_db}" | gzip > "$BACKUP_FILE" 2>/dev/null; then
    echo -e "${GREEN}Backup saved: $BACKUP_FILE${NC}"
else
    echo -e "${YELLOW}Warning: backup failed (DB might not be running yet, skipping)${NC}"
fi

# ───────────────────────────────
# 3. Pull new image
# ───────────────────────────────
echo -e "${YELLOW}Pulling latest app image...${NC}"
docker compose pull app

# ───────────────────────────────
# 4. Restart only app (postgres stays up)
# ───────────────────────────────
echo -e "${YELLOW}Restarting app container...${NC}"
docker compose up -d --no-deps --remove-orphans app

# ───────────────────────────────
# 5. Health check with retry
# ───────────────────────────────
echo -e "${YELLOW}Waiting for app to be healthy...${NC}"
for i in $(seq 1 30); do
    if curl -sf http://localhost:3000/api/health > /dev/null 2>&1; then
        echo -e "${GREEN}App is healthy!${NC}"
        break
    fi
    if [ "$i" -eq 30 ]; then
        echo -e "${RED}App failed to start after 60s!${NC}"
        echo "Container status:"
        docker compose ps
        echo ""
        echo "Recent logs:"
        docker compose logs app --tail 50
        exit 1
    fi
    sleep 2
done

# ───────────────────────────────
# 6. Status
# ───────────────────────────────
echo ""
echo "Container status:"
docker compose ps

# ───────────────────────────────
# 7. Cleanup
# ───────────────────────────────
echo -e "${YELLOW}Cleaning up...${NC}"

# Remove old Docker images
docker image prune -af --filter "until=24h" 2>/dev/null || true

# Remove old backups (keep last 10)
ls -t "$BACKUP_DIR"/pilateshub_*.sql.gz 2>/dev/null | tail -n +11 | xargs rm -f 2>/dev/null || true

# Docker system cleanup (unused volumes, build cache)
docker system prune -f --volumes --filter "until=72h" 2>/dev/null || true

echo ""
DISK_USAGE=$(df -h / | awk 'NR==2 {print $5 " used (" $3 "/" $2 ")"}')
echo "Disk usage: $DISK_USAGE"
echo ""
echo -e "${GREEN}Deployment completed!${NC}"
