const { app, BrowserWindow, ipcMain } = require('electron');
const OpenAI = require('openai');
const path = require('path');

// Store API keys per model
const apiKeys = {};

function createWindow () {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  win.loadFile('index.html');
}

// Handle API key setting from renderer
ipcMain.handle('set-api-key', async (event, { model, key }) => {
  apiKeys[model] = key;
  return { success: true };
});

// Helper to get OpenAI client for a model
function getClient(model) {
  const key = apiKeys[model];
  if (!key) throw new Error(`No API key set for model ${model}`);
  // Map model to appropriate API endpoint
  // For Deepseek, Qwen we might use custom endpoints; here we just show OpenAI usage.
  return new OpenAI({ apiKey: key });
}

// Handle chat requests
ipcMain.handle('chat', async (event, { model, message }) => {
  const client = getClient(model);
  try {
    // Using OpenAI chat completions as example; adapt for Deepseek/Qwen endpoints as needed.
    const response = await client.chat.completions.create({
      model, // model name passed could be "gpt-4o-mini" etc; for Deepseek/Qwen you'd set appropriate model and endpoint
      messages: [{ role: 'user', content: message }],
      // temperature: 0.7,
    });
    return { success: true, reply: response.choices[0].message.content };
  } catch (err) {
    console.error(err);
    return { success: false, error: err.message };
  }
}

function createWindow () {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  win.loadFile('index.html');
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'macOS') {
    app.quit();
  }
});