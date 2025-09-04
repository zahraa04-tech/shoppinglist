import React, { useState, useEffect } from 'react';
import ListCard from '../components/listcard';
import '../style/shoplist.css';

function Shoplist() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [totalCost, setTotalCost] = useState(0);

  useEffect(() => {
    const total = items.reduce((sum, item) => sum + Number(item.price), 0);
    setTotalCost(total);
  }, [items]);

  const addItem = (e) => {
    e.preventDefault();
    if (!name || !price) return;

    const isItemExist = items.some(item => item.name.toLowerCase() === name.toLowerCase());
    if (isItemExist) {
      alert(`The item "${name}" is already in the list.`);
      return;
    }

    setItems(prev => [
      ...prev,
      { id: Date.now(), name: name, price: Number(price) }
    ]);
    setName('');
    setPrice('');
  };

  const deleteItem = (id) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      setItems(prev => prev.filter(item => item.id !== id));
    }
  };

  const clearAllItems = () => {
    if (window.confirm("Are you sure you want to delete all items?")) {
      setItems([]);
    }
  };

  const editItem = (id, newName, newPrice) => {
    setItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, name: newName, price: Number(newPrice) } : item
      )
    );
  };

  return (
    <div className="price-tracker-container">
      <div className="tracker-title"><h1>🛒Shopping list</h1></div>
      
      <div className="summary-card">
        <div className="summary-details">
          <p>Total Items: <span className="summary-value">{items.length}</span></p>
          <p>Total Cost: <span className="summary-value">${totalCost.toFixed(2)}</span></p>
        </div>
        <button onClick={clearAllItems} className="clear-all-btn">
          🗑️ Clear All
        </button>
      </div>

      <form onSubmit={addItem} className="add-item-form">
        <div className="form-group">
          <input
            type="text"
            placeholder="Item Name"
            value={name}
            onChange={e => setName(e.target.value)}
            className="item-name-input"
            required
          />
        </div>

        <div className="form-group">
          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={e => setPrice(e.target.value)}
            className="price-input-field"
            required
          />
        </div>
        <button type="submit" className="add-item-btn">
          Add Item
        </button>
      </form>

      <div className="items-list">
        {items.map(item => (
          <div key={item.id} className="item-card">
            <ListCard
              item={item}
              onDelete={deleteItem}
              onEdit={editItem}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Shoplist;