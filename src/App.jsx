import React from 'react'

const App = () => {
  const [text, setText] = React.useState('');
  const [amount, setAmount] = React.useState('');
  const [transactions, setTransactions] = React.useState([]);

  const addTransaction = () => {
    if (!text || !amount) return;

    const newTransaction = {
      id: Date.now(),
      text,
      amount: Number(amount),
    };
    setTransactions([newTransaction, ...transactions]);
    setText('');
    setAmount('');
  };

  const total = transactions.reduce((acc, item) => acc + item.amount, 0);
  return (
    <div>
      <div className="min-h-screen bg-gray-100 flex justify-center items-center p-4">
      <div className="bg-white shadow-lg rounded-3xl p-6 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-4">
        EXPENSE TRACKER
        </h1>

        <div className="bg-blue-100 p-4 rounded-4xl mb-4 text-center">
          <p className="text-gray-600">Total Balance</p>
          <h2 className="text-2xl font-bold">${total}</h2>
        </div>
          <input
          type="text"
          placeholder="Enter title"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full border p-2 rounded-xl mb-3"
        />
      <input
          type="number"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full border p-2 rounded-xl mb-3"
        />
          <button
          onClick={addTransaction}
          className="w-full bg-black-500 text-black p-2 rounded-xl"
        >
          Add Transaction
        </button>

        <div className="mt-5">
          <h3 className="font-semibold mb-2">FINAL AMOUNT</h3>
          {transactions.map((item) => (
            <div
              key={item.id}
              className="flex justify-between bg-gray-100 p-2 rounded-xl mb-2"
            >
              <span>{item.text}</span>
              <span>${item.amount}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
  )
}

export default App  