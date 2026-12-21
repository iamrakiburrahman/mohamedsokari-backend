/**
 * Runs before the dev server starts. If an old instance of THIS project is still
 * holding the port (e.g. a previous `npm run dev` that was never stopped), it is
 * stopped automatically so you never see "EADDRINUSE".
 * A process that belongs to some other project is left alone and reported instead.
 */
require('dotenv').config();
const { execSync } = require('child_process');
const path = require('path');

const port = Number(process.env.PORT);
if (!port) process.exit(0);

const isWin = process.platform === 'win32';
const projectDir = path.resolve(__dirname, '..').toLowerCase().replace(/\\/g, '/');

const run = (cmd) => execSync(cmd, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });

function listeningPids() {
     try {
          if (isWin) {
               return [
                    ...new Set(
                         run('netstat -ano -p tcp')
                              .split(/\r?\n/)
                              .filter((l) => /LISTENING/i.test(l) && new RegExp(`:${port}\\s`).test(l))
                              .map((l) => Number(l.trim().split(/\s+/).pop())),
                    ),
               ].filter(Boolean);
          }
          return run(`lsof -t -iTCP:${port} -sTCP:LISTEN`).split('\n').filter(Boolean).map(Number);
     } catch {
          return [];
     }
}

function commandLine(pid) {
     try {
          if (isWin) {
               return run(
                    `powershell -NoProfile -Command "(Get-CimInstance Win32_Process -Filter 'ProcessId=${pid}').CommandLine"`,
               );
          }
          return run(`ps -p ${pid} -o args=`);
     } catch {
          return '';
     }
}

const pids = listeningPids().filter((p) => p !== process.pid);
for (const pid of pids) {
     const cmd = commandLine(pid).toLowerCase().replace(/\\/g, '/');
     if (cmd.includes(projectDir)) {
          console.log(`[free-port] Port ${port} is used by an old instance of this app (PID ${pid}) - stopping it...`);
          try {
               process.kill(pid, 'SIGKILL');
          } catch (e) {
               console.log(`[free-port] Could not stop PID ${pid}: ${e.message}`);
          }
     } else {
          console.log(
               `[free-port] Port ${port} is used by another program (PID ${pid}). Change PORT in .env or stop that program.`,
          );
     }
}
// give the OS a moment to release the socket
if (pids.length) Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 800);
