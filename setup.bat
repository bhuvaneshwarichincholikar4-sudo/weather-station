@echo off
set "PATH=C:\Program Files\nodejs;%PATH%"
npx -y create-vite@latest . --template react
npm install @phosphor-icons/react framer-motion axios lucide-react date-fns
