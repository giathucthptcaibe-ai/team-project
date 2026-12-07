FROM node:26-alpine
WORKDIR /usr/src/app
EXPOSE 3001
CMD ["sh", "-c", "if [ -f package.json ]; then npm install && npm run dev; else tail -f /dev/null; fi"]
