const TableService = require('../services/TableService');

const getUsers = async (req, res) => {
  try {
    const users = await TableService.get(process.env.USER_TABLE_ID);
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getCurrentUser = async (req, res) => {
  try {
    const { recordId } = req.params;

    if (!recordId) {
      return res.status(400).json({ error: 'Не передан recordId' });
    }

    const user = await TableService.getByRecordId(
      process.env.USER_TABLE_ID,
      recordId
    );

    if (!user) {
      return res.status(404).json({ error: 'Пользователь не найден' });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { getUsers, getCurrentUser };
