const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let systemData = {
  blender: { status: 'OFF', timer: '00:00', arus: 0, sensor1: 'KOSONG', sensor2: 'KOSONG' },
  conveyor: { status: 'OFF' },
  heater: { status: 'OFF', suhu: 0, heater1: 'OFF', heater2: 'OFF', fan1: 'OFF', fan2: 'OFF', fan3: 'OFF' }
};

app.post('/api/data', (req, res) => {
  const { topic, payload } = req.body;
  
  const isOn = (val) => val === 'start' || val === 'ON' || val === 'auto';

  if (topic === 'blender') systemData.blender.status = isOn(payload) ? 'ON' : 'OFF';
  if (topic === 'conveyor') systemData.conveyor.status = isOn(payload) ? 'ON' : 'OFF';
  if (topic === 'heater') systemData.heater.status = isOn(payload) ? 'ON' : 'OFF';
  if (topic === 'heater1') systemData.heater.heater1 = isOn(payload) ? 'ON' : 'OFF';
  if (topic === 'heater2') systemData.heater.heater2 = isOn(payload) ? 'ON' : 'OFF';
  if (topic === 'fan1') systemData.heater.fan1 = isOn(payload) ? 'ON' : 'OFF';
  if (topic === 'fan2') systemData.heater.fan2 = isOn(payload) ? 'ON' : 'OFF';
  if (topic === 'fan3') systemData.heater.fan3 = isOn(payload) ? 'ON' : 'OFF';

  res.json({ success: true });
});

app.get('/api/data', (req, res) => {
  res.json(systemData);
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});