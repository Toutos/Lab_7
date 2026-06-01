const TableService = require('../services/TableService');

function getUserRecordId(userIdField) {
  if (!userIdField) return null;

  if (Array.isArray(userIdField)) {
    const first = userIdField[0];
    if (typeof first === 'string') return first;
    return first?.recordId || first?.id || null;
  }

  if (typeof userIdField === 'object') {
    return userIdField.recordId || userIdField.id || null;
  }

  return null;
}

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Укажите email и пароль' });
    }

    const data = await TableService.get(process.env.LOGIN_TABLE_ID);

    const record = data.data.records.find((r) => {
      return (
        String(r.fields.Email).trim().toLowerCase() ===
          String(email).trim().toLowerCase() &&
        String(r.fields.Password).trim() === String(password).trim()
      );
    });

    if (!record) {
      return res.status(401).json({ error: 'Неверный email или пароль' });
    }

    const recordId = getUserRecordId(record.fields.UserId);

    if (!recordId) {
      return res.status(500).json({ error: 'Не найден recordId пользователя' });
    }

    res.json({ message: 'Успешная авторизация', recordId });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { login };
