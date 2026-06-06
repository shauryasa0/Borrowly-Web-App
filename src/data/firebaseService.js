import { getDatabase, ref, get, push, set, update } from 'firebase/database';

// Fetch all equipment items
export async function fetchAllEquipment() {
  try {
    const db = getDatabase();
    const equipmentRef = ref(db, 'equipment');
    const snapshot = await get(equipmentRef);
    if (snapshot.exists()) {
      const data = snapshot.val();
      // Convert object with IDs to array format
      return Object.entries(data).map(([id, item]) => ({
        id,
        ...item
      }));
    }
    return [];
  } catch (error) {
    console.error('Error fetching equipment:', error);
    throw error;
  }
}

// Fetch a single equipment item by ID
export async function fetchEquipmentById(id) {
  try {
    const db = getDatabase();
    const equipmentRef = ref(db, `equipment/${id}`);
    const snapshot = await get(equipmentRef);
    if (snapshot.exists()) {
      return {
        id,
        ...snapshot.val()
      };
    }
    return null;
  } catch (error) {
    console.error('Error fetching equipment:', error);
    throw error;
  }
}

// Add a new equipment item
export async function addEquipment(equipmentData) {
  try {
    const db = getDatabase();
    const equipmentRef = ref(db, 'equipment');
    const newItemRef = push(equipmentRef);
    
    const newData = {
      name: equipmentData.name,
      image: equipmentData.image || '/img/placeholder.jpg',
      status: equipmentData.status || 'available',
      borrower: equipmentData.borrower || null,
      borrowDate: equipmentData.borrowDate || null,
      dueDate: equipmentData.dueDate || null,
      condition: equipmentData.condition || '',
      conditionHistory: equipmentData.conditionHistory || [],
      availableUntil: equipmentData.availableUntil || null,
    };
    
    await set(newItemRef, newData);
    return {
      id: newItemRef.key,
      ...newData
    };
  } catch (error) {
    console.error('Error adding equipment:', error);
    throw error;
  }
}

// Update an equipment item
export async function updateEquipment(id, updates) {
  try {
    const db = getDatabase();
    const equipmentRef = ref(db, `equipment/${id}`);
    await update(equipmentRef, updates);
    return { id, ...updates };
  } catch (error) {
    console.error('Error updating equipment:', error);
    throw error;
  }
}
