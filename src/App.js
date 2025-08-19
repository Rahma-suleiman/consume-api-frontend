import './App.css';
import { QueryClient, QueryClientProvider } from 'react-query';
import TableHook from './comonent/TableHook';
import TableUseQuery from './comonent/TableUseQuery';
import { SimpleUseQuery } from './comonent/SimpleUseQuery';

const queryClient = new QueryClient()

function App() {
  return (
   <QueryClientProvider client={queryClient}>
    <TableHook/>
    {/* <TableUseQuery/> */}
    {/* <SimpleUseQuery/> */}
   </QueryClientProvider>
  );
}

export default App;
