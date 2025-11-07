# 🔧 Troubleshooting Guide - A.I.R. System

## Common Issues & Solutions

---

## 🚨 INSTALLATION ISSUES

### Problem: `npm install` fails with errors

**Solution 1**: Clear npm cache
```powershell
npm cache clean --force
npm install
```

**Solution 2**: Delete node_modules and reinstall
```powershell
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
```

**Solution 3**: Use different Node version
```powershell
# Check your Node version
node --version

# Should be v18 or higher
# If not, download from nodejs.org
```

---

### Problem: "Cannot find module" errors

**Solution**: Make sure you're in the right directory
```powershell
# For backend
cd air-monitoring-system\services\backend
npm install

# For frontend
cd air-monitoring-system\services\frontend
npm install
```

---

## 🚨 STARTUP ISSUES

### Problem: Backend shows "Port 8080 already in use"

**Solution**: Kill the process using port 8080
```powershell
# Find the process
netstat -ano | findstr :8080

# Kill it (replace XXXX with PID number)
taskkill /PID XXXX /F

# Restart backend
npm run dev
```

---

### Problem: Frontend shows "Port 5173 already in use"

**Solution**: Kill the process using port 5173
```powershell
# Find the process
netstat -ano | findstr :5173

# Kill it (replace XXXX with PID number)
taskkill /PID XXXX /F

# Restart frontend
npm run dev
```

---

### Problem: Backend starts but shows database connection error

**Solution**: This is expected! We're using mock data
- The error message is normal for the 40% implementation
- Backend will continue running despite the message
- Frontend will still work properly

---

## 🚨 RUNTIME ISSUES

### Problem: Page loads but shows "Failed to load dashboard data"

**Checklist**:
1. ✅ Is backend running? Check terminal for "Server running on port 8080"
2. ✅ Check frontend .env file has correct API URL
3. ✅ Open browser DevTools (F12) and check Network tab for errors

**Solution**:
```powershell
# Stop both servers (Ctrl+C)
# Restart backend first
cd air-monitoring-system\services\backend
npm run dev

# Wait 5 seconds, then restart frontend
cd air-monitoring-system\services\frontend
npm run dev
```

---

### Problem: Province detail page shows 404 or blank

**Solution**: Make sure backend has the new controller
```powershell
# Check if file exists
Test-Path air-monitoring-system\services\backend\src\controllers\province.controller.ts

# Should return: True
# If False, the file wasn't created properly
```

---

### Problem: Charts not displaying

**Solution 1**: Check if Recharts is installed
```powershell
cd air-monitoring-system\services\frontend
npm list recharts

# Should show: recharts@2.x.x
# If not found:
npm install recharts
```

**Solution 2**: Clear browser cache
- Press `Ctrl + Shift + Delete`
- Clear cached images and files
- Reload page

---

### Problem: Styles look broken or unstyled

**Solution**: Tailwind CSS not building properly
```powershell
cd air-monitoring-system\services\frontend

# Stop the dev server (Ctrl+C)
# Delete build cache
Remove-Item -Recurse -Force node_modules/.vite

# Restart
npm run dev
```

---

## 🚨 PRESENTATION DAY EMERGENCIES

### Emergency Plan A: System Crashes During Demo

**Stay Calm & Do This**:
1. Say: "Let me restart the system quickly"
2. Close all terminals
3. Run `START.ps1` again
4. While waiting, talk about the architecture
5. System should be back in 30 seconds

---

### Emergency Plan B: Can't Get System Running

**Use Backup Materials**:
1. Open screenshots folder
2. Walk through the screens manually
3. Explain functionality while showing images
4. Show backup video if available

---

### Emergency Plan C: Internet/WiFi Issues

**We Don't Need Internet!**
- Backend and frontend run locally
- Mock data doesn't require internet
- Only port 8080 and 5173 on localhost
- Should work offline

---

## 🚨 BROWSER ISSUES

### Problem: Page looks weird in browser

**Solution**: Use Chrome or Edge (Recommended)
- Firefox should work but not tested
- Safari/IE not supported

**Quick Fix**:
- Press `F5` to refresh
- Try `Ctrl + Shift + R` (hard refresh)
- Zoom to 100% (`Ctrl + 0`)

---

### Problem: Console shows TypeScript errors

**Solution**: Ignore them during presentation
- Red errors in browser console are OK for demo
- System still functions
- We're showing proof-of-concept
- Can mention "still in development phase"

---

## 🚨 DATA ISSUES

### Problem: All provinces showing same AQI

**This is EXPECTED**:
- Mock data is semi-random
- Refreshing page changes values
- This demonstrates the UI, not real data
- Can mention: "Using simulated data for this demo"

---

### Problem: Charts showing strange data

**This is OK**:
- Mock data is random
- Shows the functionality
- Explain: "This is simulated data to demonstrate the visualization capabilities"

---

## 🚨 PERFORMANCE ISSUES

### Problem: Page loads slowly

**Quick Fixes**:
1. Close other browser tabs
2. Close other applications
3. Restart browser
4. Clear browser cache

**During Demo**:
- Use loading skeletons as talking point
- Say: "The loading states provide good UX while fetching data"
- Turn issue into feature explanation

---

## 🚨 PANIC SITUATIONS

### "Everything is broken and presentation is in 10 minutes!"

**Nuclear Option**:
```powershell
# 1. Kill everything
taskkill /F /IM node.exe

# 2. Navigate to project
cd Airshed-for-defense

# 3. Run the startup script
.\START.ps1

# 4. Wait 1 minute
# 5. Open http://localhost:5173 manually if it doesn't open

# 6. If still broken, use screenshots/video backup
```

---

### "I forgot how to demo!"

**Read QUICK_REFERENCE.md**:
1. Show dashboard
2. Click Bulacan
3. Point to stats
4. Scroll to chart
5. Scroll to pollutants
6. Click back
7. Done!

---

## 🛠️ PREVENTIVE MEASURES

### Night Before Checklist:
- [ ] Run full installation
- [ ] Test complete demo flow 3 times
- [ ] Take screenshots of every page
- [ ] Record 2-minute video walkthrough
- [ ] Charge laptop to 100%
- [ ] Test on presentation venue WiFi (if possible)
- [ ] Have backup USB with screenshots
- [ ] Print QUICK_REFERENCE.md

### Morning Of Checklist:
- [ ] Don't install updates
- [ ] Don't open other heavy applications
- [ ] Test system one more time
- [ ] Have terminals ready but not running
- [ ] Browser open to localhost:5173 but page blank
- [ ] START.ps1 ready to click

---

## 📞 LAST RESORT CONTACTS

### If Complete System Failure:

**Option 1**: Show Code
- Open VS Code
- Show project structure
- Walk through key files
- Explain architecture

**Option 2**: Architecture Presentation
- Draw system diagram on board
- Explain data flow
- Discuss tech stack
- Show screenshots from phone

**Option 3**: Live Code
- Open a component file
- Explain the React code
- Show TypeScript benefits
- Demonstrate thinking process

---

## 💡 TURNING BUGS INTO FEATURES

### If Something Goes Wrong:

**Don't Say**: "Oh no, it's broken!"

**Do Say**:
- "This is why we have error handling states"
- "This demonstrates the loading experience"
- "In production, this would retry automatically"
- "Let me show you the code that handles this"
- "This is part of our development process"

---

## 🎯 CONFIDENCE MANTRAS

When stressed, remember:
- ✅ Your system works (you tested it)
- ✅ Bugs happen in demos (panel understands)
- ✅ Your idea is solid (that's what matters)
- ✅ You've done great work (40% is impressive)
- ✅ Panel wants you to succeed (they're not enemies)

---

## 📋 PRE-DEMO SANITY CHECK

**5 Minutes Before:**
```
✅ Backend terminal shows: "Server running on port 8080"
✅ Frontend terminal shows: "Local: http://localhost:5173"
✅ Browser open to localhost:5173
✅ Dashboard loads and shows 7 provinces
✅ Can click on a province and see detail page
✅ QUICK_REFERENCE.md nearby
✅ Deep breath taken
✅ Smile ready
```

---

## 🎉 REMEMBER

**Most Important**:
- Your idea > perfect demo
- Your explanation > bug-free code
- Your enthusiasm > technical perfection
- Your potential > current state

**The panel evaluates**:
1. Problem understanding
2. Solution approach
3. Technical feasibility
4. Your capabilities
5. Project scope

**A working demo is a BONUS, not the requirement!**

---

## 🚀 FINAL WORDS

Technology fails sometimes. That's OK.

You're not being graded on perfect code.

You're being evaluated on your ability to:
- Identify a real problem
- Propose a reasonable solution
- Demonstrate technical competency
- Plan a realistic timeline
- Communicate effectively

**You've got all of these. You're ready.** ✅

---

**Good Luck! 🍀**

*P.S. - The system works. We tested it. Trust the process.*
