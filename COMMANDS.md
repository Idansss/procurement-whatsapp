# Quick Command Reference

## 🎯 Running from ROOT Directory

When you're in `C:\Users\Admin\Desktop\WhatsappProAI\`, use these commands:

### Start Services
```powershell
# Start Frontend (Web)
npm run dev:frontend

# Start Backend (API) - Needs database first
npm run dev:backend

# Start Mobile App
npm run dev:mobile

# Install all dependencies
npm run install:all

# Build all packages
npm run build:all
```

## 📁 Running from Specific Folders

### Frontend Directory
```powershell
cd frontend
npm run dev        # Starts Next.js on port 3001
npm run build      # Build for production
npm run start      # Start production server
```

### Backend Directory
```powershell
cd backend
npm run start:dev  # Starts NestJS with hot-reload
npm run build      # Build TypeScript
npm run start:prod # Start production server
```

### Shared Directory
```powershell
cd shared
npm run build      # Build TypeScript types
```

### Mobile Directory
```powershell
cd mobile
npm start          # Start Expo development server
npm run android    # Run on Android
npm run ios        # Run on iOS
```

## ⚡ Quick Access URLs

Once services are running:

| Service | URL |
|---------|-----|
| **Frontend** | http://localhost:3001 |
| **Backend API** | http://localhost:3000/api/v1 |
| **API Docs** | http://localhost:3000/api/v1/docs |

## 🔧 Common Tasks

### Check What's Running
```powershell
# Check specific port
netstat -ano | findstr :3001
netstat -ano | findstr :3000

# Check all Node processes
Get-Process node
```

### Stop Services
```powershell
# Kill process on port 3001
$process = Get-Process -Id (Get-NetTCPConnection -LocalPort 3001).OwningProcess
Stop-Process -Id $process.Id

# Or kill all Node processes (careful!)
Stop-Process -Name node
```

### Rebuild Everything
```powershell
# From root
npm run clean
npm run install:all
npm run build:all
```

## ❌ Common Mistakes

### ❌ Wrong Command
```powershell
# From root - THIS WON'T WORK
npm run dev
```

### ✅ Correct Commands
```powershell
# From root - USE THESE
npm run dev:frontend    # For frontend
npm run dev:backend     # For backend

# Or navigate to folder first
cd frontend
npm run dev
```

## 🐳 Docker Commands

If Docker is installed:

```powershell
# Start all infrastructure
docker-compose up -d

# Stop all services
docker-compose down

# View logs
docker-compose logs -f

# Restart specific service
docker-compose restart postgres
```

## 📊 Current Status

**Right now, you should:**

1. **Wait 30-60 seconds** for Next.js to compile
2. **Open browser**: http://localhost:3001
3. **Explore the UI!**

**Note**: Backend needs PostgreSQL database to run. Frontend works without it!

## 🆘 Troubleshooting

### Frontend won't start
```powershell
cd frontend
Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue
npm run dev
```

### Backend won't start
Check if PostgreSQL is running:
```powershell
# Test PostgreSQL connection
Test-NetConnection -ComputerName localhost -Port 5432
```

### Port already in use
```powershell
# Find and kill process on port 3001
netstat -ano | findstr :3001
taskkill /PID <process_id> /F
```

## 💡 Pro Tips

1. **Always use workspace commands from root**: `npm run dev:frontend` not `npm run dev`
2. **Or navigate to the folder first**: `cd frontend` then `npm run dev`
3. **Check package.json** to see available scripts: `npm run`
4. **Use separate terminals** for backend and frontend
5. **Backend requires database** - frontend works standalone

---

**Quick Start**: `npm run dev:frontend` → Wait → Open http://localhost:3001

