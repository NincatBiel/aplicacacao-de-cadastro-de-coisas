const db = require('../config/db');

exports.getAll = async (req, res) => {
    try {
        const search = req.query.search || '';
        const [rows] = await db.query('SELECT * FROM clients WHERE name LIKE ? OR email LIKE ?', [`%${search}%`, `%${search}%`]);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar clientes.' });
    }
};

exports.getById = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM clients WHERE id = ?', [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ error: 'Cliente não encontrado.' });
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar cliente.' });
    }
};

exports.create = async (req, res) => {
    const { name, email, phone, birth_date } = req.body;
    if (!name || !email || !birth_date) {
        return res.status(400).json({ error: 'Nome, email e data de nascimento são obrigatórios.' });
    }
    try {
        const [result] = await db.query(
            'INSERT INTO clients (name, email, phone, birth_date) VALUES (?, ?, ?, ?)',
            [name, email, phone, birth_date]
        );
        res.status(201).json({ message: 'Cliente cadastrado com sucesso!', id: result.insertId });
    } catch (error) {
        if(error.code === 'ER_DUP_ENTRY') return res.status(400).json({ error: 'Email já cadastrado.' });
        res.status(500).json({ error: 'Erro ao cadastrar cliente.' });
    }
};

exports.update = async (req, res) => {
    const { name, email, phone, birth_date } = req.body;
    try {
        await db.query(
            'UPDATE clients SET name=?, email=?, phone=?, birth_date=? WHERE id=?',
            [name, email, phone, birth_date, req.params.id]
        );
        res.json({ message: 'Cliente atualizado com sucesso!' });
    } catch (error) {
        res.status(500).json({ error: 'Erro ao atualizar cliente.' });
    }
};

exports.delete = async (req, res) => {
    try {
        await db.query('DELETE FROM clients WHERE id=?', [req.params.id]);
        res.json({ message: 'Cliente excluído com sucesso!' });
    } catch (error) {
        res.status(500).json({ error: 'Erro ao excluir cliente.' });
    }
};
