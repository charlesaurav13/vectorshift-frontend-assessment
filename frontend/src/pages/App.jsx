import { Toaster } from 'react-hot-toast';
import { PipelineToolbar } from '../components/PipelineToolbar';
import { PipelineUI } from '../components/PipelineUI';
import { SubmitButton } from '../components/SubmitButton';

function App() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden', background: '#f8fafc' }}>
      <Toaster position="top-right" />
      <PipelineToolbar />
      <PipelineUI />
      <SubmitButton />
    </div>
  );
}

export default App;
