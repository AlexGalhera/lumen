#!/bin/bash
set -euo pipefail
cd /home/hayashi/Projetos/LUMEN/lumen
/usr/bin/npm install
/usr/bin/npx prisma db push
/usr/bin/npm run db:seed
/usr/bin/npx next dev -p 3100
