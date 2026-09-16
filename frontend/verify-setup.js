// Quick verification script
const fs = require('fs')
const path = require('path')

console.log('🔍 Verifying Frontend Setup...\n')

const checks = [
  {
    name: 'index.html exists',
    check: () => fs.existsSync(path.join(__dirname, 'index.html')),
    fix: 'index.html should be in the frontend root directory'
  },
  {
    name: 'src/main.jsx exists',
    check: () => fs.existsSync(path.join(__dirname, 'src', 'main.jsx')),
    fix: 'src/main.jsx should exist'
  },
  {
    name: 'src/App.jsx exists',
    check: () => fs.existsSync(path.join(__dirname, 'src', 'App.jsx')),
    fix: 'src/App.jsx should exist'
  },
  {
    name: 'vite.config.js exists',
    check: () => fs.existsSync(path.join(__dirname, 'vite.config.js')),
    fix: 'vite.config.js should exist'
  },
  {
    name: 'package.json exists',
    check: () => fs.existsSync(path.join(__dirname, 'package.json')),
    fix: 'package.json should exist'
  },
  {
    name: 'node_modules exists',
    check: () => fs.existsSync(path.join(__dirname, 'node_modules')),
    fix: 'Run: npm install'
  }
]

let allPassed = true

checks.forEach(({ name, check, fix }) => {
  const passed = check()
  console.log(`${passed ? '✅' : '❌'} ${name}`)
  if (!passed) {
    console.log(`   Fix: ${fix}\n`)
    allPassed = false
  }
})

if (allPassed) {
  console.log('\n✅ All checks passed!')
  console.log('\n📝 Next steps:')
  console.log('   1. Run: npm run dev')
  console.log('   2. Open: http://localhost:3000')
} else {
  console.log('\n❌ Some checks failed. Please fix the issues above.')
  process.exit(1)
}

