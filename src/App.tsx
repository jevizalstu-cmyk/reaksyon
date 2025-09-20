import React from 'react';
import MyButton from './MyButton'; // Import our custom button
function App() {
return (
<div style={{ padding: '20px' }}>
<h1>Hello React + TypeScript!</h1>
{/* First button (enabled) */}
<MyButton title="Click Me" />
{/* Second button (disabled) */}
<MyButton title="Disabled Button" disabled={true} />
</div>
);
}
export default App;
