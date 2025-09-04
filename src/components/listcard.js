import React, { useState } from 'react';
import '../style/listcard.css';

function ListCard({ item, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(item.name);
  const [editedPrice, setEditedPrice] = useState(item.price);


  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete ${item.name}?`)) {
      onDelete(item.id);
    }
  };

  const handleEdit = () => {
    if (isEditing) {
      onEdit(item.id, editedName, editedPrice);
    }
    setIsEditing(!isEditing);
  };

  const getPriceColor = (price) => {
    const numPrice = parseFloat(price);
    if (numPrice < 20) return '#28a745';
    if (numPrice >= 20 && numPrice <= 50) return '#fd7e14'; 
    return '#dc3545'; 
  };

  return (
    <div className="list-item-card">
      <div className="item-name">
        {isEditing ? (
          <input
            type="text"
            value={editedName}
            onChange={(e) => setEditedName(e.target.value)}
            className="edit-input"
          />
        ) : (
          <span>{item.name}</span>
        )}
      </div>

      <div className="item-controls">
        {isEditing ? (
          <input
            type="number"
            value={editedPrice}
            onChange={(e) => setEditedPrice(e.target.value)}
            className="edit-input price-input"
            style={{ color: getPriceColor(editedPrice) }} 
          />
        ) : (
          <span className="item-price" style={{ color: getPriceColor(item.price) }}>
            ${item.price}
          </span>
        )}

        <div className="item-actions">
          <button className="action-btn edit-btn" onClick={handleEdit}>
            {isEditing ? '✓' : '✏️'}
          </button>
          <button className="action-btn delete-btn" onClick={handleDelete}>
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
}

export default ListCard;