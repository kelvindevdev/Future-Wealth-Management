import {Routes, Route} from 'react-router-dom'

import HomePage from './pages/HomePage'
import TransactionsPage from './features/transactions/pages/TransactionsPage'
import TransactionDetailPage from './features/transactions/pages/TransactionDetailPage'

import './App.css'

function App() {

  return (
    <Routes>
      <Route 
        path="/"
        element={<HomePage />}
      />

      <Route 
        path="/transactions"
        element={<TransactionsPage />}
      />

      <Route 
        path="/transactions/:id"
        element={<TransactionDetailPage />}
      />
      
    </Routes>
  )
}

export default App
