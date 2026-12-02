export const stops = ['agents', 'calendar', 'oneApp', 'signIn', 'appearance', 'sources', 'connect', 'mobile'];
export const stepNames = ['AI delegation', 'Calendar', 'All in One', 'Sign in', 'Appearance', 'Import and lists', 'Connect agents', 'iPhone'];
export function stopIndex(page) {
  if (['inbox', 'name'].includes(page)) return 3;
  if (['importPreview', 'lists'].includes(page)) return 5;
  if (page === 'finished') return 7;
  return stops.indexOf(page);
}
export const headings = {
  agents: ['Works with MCP', 'Assign to-dos to your AI', 'Assign a to-do to Claude or ChatGPT and follow its progress right in Calesto.'],
  calendar: ['Calendar', 'Plan your week in one view', 'Give each to-do a day and a time, and see it right next to your meetings.'],
  oneApp: ['All in One', 'One app instead of four', 'Your to-dos, calendar and focus timer in one place. No more switching apps.'],
  signIn: ['', 'Sign in to Calesto', 'Sign in to save your to-dos and keep everything in sync across your devices.'],
  inbox: ['', 'Check your inbox', 'The demo link for alex@example.com is ready to open.'],
  name: ['', 'What’s your name?', 'Choose a display name for this local preview.'],
  appearance: ['Customize', 'Make Calesto yours', 'Pick a theme and an accent color. You can change both later in Settings.'],
  sources: ['', 'Bring your tasks with you', 'Import from the app you use today. You’ll review everything before it’s added to Calesto.'],
  lists: ['', 'Set up your lists', 'Pick the lists you want to start with. You can rename them or add more later.'],
  connect: ['', 'Connect Your Agents', 'Let ChatGPT, Claude and other assistants tackle work straight from your lists.'],
  mobile: ['iOS', 'Take Calesto with you', 'Get the iPhone app to see your to-dos and calendar on the go. Everything stays in sync.']
};
export const presets = [['🪵','Work'],['🪴','Personal'],['🎨','Side project'],['💪','Health'],['🧾','Admin'],
  ['⛺️','Errands'],['📚','Learning'],['✈️','Travel'],['🧸','People']];
export const colors = [['Blue','#0086ff'],['Purple','#7362ff'],['Teal','#00aeb7'],['Pink','#fa359e'],
  ['Orange','#f46911'],['Red','#f72e46'],['Green','#24ae5a']];
export const sources = [
  ['Todoist','TodoistLogo'], ['Linear','LinearLogo'], ['Things','ThingsLogo','Import from the Things app on this Mac'],
  ['Apple Reminders','AppleRemindersLogo','Import from the Reminders app on this Mac'], ['Notion','NotionLogo','Import from your workspace'],
  ['Google Tasks','GoogleTasksLogo'], ['Microsoft To Do','MicrosoftToDoLogo'], ['TickTick','TickTickLogo'], ['ClickUp','ClickUpLogo'],
  ['Motion','MotionLogo'], ['Amie','AmieLogo','Coming soon']
];
export const agents = [['Claude','ClaudeLogo'], ['ChatGPT','OpenAILogo'], ['Muse','MuseLogo'], ['Grok Bot','GrokBotLogo'],
  ['ChatGPT Dot','ChatGPTDotLogo'], ['Claude Duet','ClaudeDuetLogo'], ['Hark','HarkLogo'], ['Grok','GrokLogo'],
  ['Cursor','CursorLogo'], ['Gemini','GeminiLogo']];
export const sampleLists = ['Inbox','Projects','Personal'];
export const mcpURL = 'https://mcp.calesto.app';
export const iphoneURL = 'https://www.calesto.app/iphone';

const assets = import.meta.glob('./assets/*.webp', { eager: true, query: '?url', import: 'default' });
export function art(name) { return assets['./assets/' + name + '.webp']; }
