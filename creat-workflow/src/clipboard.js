'use strict';

const { spawn } = require('child_process');

/**
 * Copy text to clipboard (cross-platform, UTF-8 safe)
 * 使用 Base64 编码传输避免编码问题
 */
async function copyToClipboard(text) {
  const platform = process.platform;

  // Windows: Base64 编码传输，确保 UTF-8
  if (platform === 'win32') {
    try {
      // 将文本转为 Base64（Node.js Buffer 默认就是 UTF-8）
      const base64 = Buffer.from(text, 'utf8').toString('base64');

      // PowerShell 解码并复制，强制 UTF-8
      const psScript = `
        [Console]::OutputEncoding = [System.Text.Encoding]::UTF8
        $bytes = [Convert]::FromBase64String('${base64}')
        $clipText = [System.Text.Encoding]::UTF8.GetString($bytes)
        Set-Clipboard -Value $clipText
      `;

      return await new Promise((resolve) => {
        const ps = spawn('powershell', [
          '-NoProfile',
          '-NoLogo',
          '-Command',
          psScript,
        ], {
          windowsHide: true,
        });

        let stderr = '';
        ps.on('data', (d) => { stderr += d.toString(); });

        ps.on('close', (code) => {
          // 如果 stderr 有错误输出，也视为失败
          const hasError = stderr && stderr.trim().length > 0;
          resolve(code === 0 && !hasError);
        });

        // 超时保护
        setTimeout(() => {
          ps.kill();
          resolve(false);
        }, 5000);
      });
    } catch {
      return false;
    }
  }

  // macOS
  if (platform === 'darwin') {
    return new Promise((resolve) => {
      const pbcopy = spawn('pbcopy', []);
      pbcopy.stdin.write(text, 'utf8');
      pbcopy.stdin.end();
      pbcopy.on('close', (code) => resolve(code === 0));
    });
  }

  // Linux
  try {
    return new Promise((resolve) => {
      const xclip = spawn('xclip', ['-selection', 'clipboard']);
      xclip.stdin.write(text, 'utf8');
      xclip.stdin.end();
      xclip.on('close', (code) => resolve(code === 0));
    });
  } catch {
    return Promise.resolve(false);
  }
}

module.exports = { copyToClipboard };
