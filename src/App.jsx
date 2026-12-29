import { Header } from './components/Header/Header';
import { ItemListContainer } from './components/ItemListContainer/ItemListContainer';
import { MainLayout } from './layout/MainLayout';

function App() {
  return (
    <>
      <MainLayout>
        <ItemListContainer greeting={'¡Bienvenidos a nuestra SYNTEX!'} />
      </MainLayout>
    </>
  );
}

export default App;
