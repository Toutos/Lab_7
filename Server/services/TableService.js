const axios = require('axios');

class TableService {
  getHeaders() {
    return {
      Authorization: `Bearer ${process.env.TOKEN}`,
      'Content-Type': 'application/json',
    };
  }

  getRecordsUrl(tableId) {
    return `${process.env.TABLES_API_URL}/${tableId}/records`;
  }

  async get(tableId) {
    const response = await axios.get(this.getRecordsUrl(tableId), {
      headers: this.getHeaders(),
      params: {
        viewId: tableId,
        fieldKey: 'name',
      },
    });

    return response.data;
  }

  async getByRecordId(tableId, recordId) {
    const data = await this.get(tableId);

    return data.data.records.find((record) => record.recordId === recordId);
  }

  async put(tableId, recordId, fields) {
    const response = await axios.put(
      this.getRecordsUrl(tableId),
      {
        records: [{ recordId, fields }],
        fieldKey: 'name',
      },
      { headers: this.getHeaders() }
    );

    return response.data;
  }

  async delete(tableId, recordIds) {
    const ids = Array.isArray(recordIds) ? recordIds.join(',') : recordIds;

    const response = await axios.delete(this.getRecordsUrl(tableId), {
      headers: this.getHeaders(),
      params: { recordIds: ids },
    });

    return response.data;
  }
}

module.exports = new TableService();
