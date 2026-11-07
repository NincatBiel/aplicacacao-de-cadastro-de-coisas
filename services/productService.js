const db = require('../config/db');

exports.getAll = async (req, res) => {
    try {
        const search = req.query.search || '';
        const [rows] = await db.query('SELECT * FROM products WHERE name LIKE ?', [`%${search}%`]);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar produtos.' });
    }
};

exports.getById = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM products WHERE id = ?', [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ error: 'Produto não encontrado.' });
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar produto.' });
    }
};

exports.create = async (req, res) => {
    const { name, description, price, quantity, category } = req.body;
    if (!name || price === undefined || !category) {
        return res.status(400).json({ error: 'Nome, preço e categoria são obrigatórios.' });
    }
    if (quantity < 0) {
        return res.status(400).json({ error: 'Quantidade não pode ser negativa.' });
    }
    try {
        const [result] = await db.query(
            'INSERT INTO products (name, description, price, quantity, category) VALUES (?, ?, ?, ?, ?)',
            [name, description, price, quantity, category]
        );
        res.status(201).json({ message: 'Produto cadastrado com sucesso!', id: result.insertId });
    } catch (error) {
        res.status(500).json({ error: 'Erro ao cadastrar produto.' });
    }
};

exports.update = async (req, res) => {
    const { name, description, price, quantity, category } = req.body;
    if (quantity < 0) {
        return res.status(400).json({ error: 'Quantidade não pode ser negativa.' });
    }
    try {
        await db.query(
            'UPDATE products SET name=?, description=?, price=?, quantity=?, category=? WHERE id=?',
            [name, description, price, quantity, category, req.params.id]
        );
        res.json({ message: 'Produto atualizado com sucesso!' });
    } catch (error) {
        res.status(500).json({ error: 'Erro ao atualizar produto.' });
    }
};

exports.delete = async (req, res) => {
    try {
        await db.query('DELETE FROM products WHERE id=?', [req.params.id]);
        res.json({ message: 'Produto excluído com sucesso!' });
    } catch (error) {
        res.status(500).json({ error: 'Erro ao excluir produto.' });
    }
};
