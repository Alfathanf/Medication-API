import { MedicationModel } from "../models/medicationModel.js";

export const MedicationController = {
  async getAll(req, res) {
    try {
        const { name, page = 1, limit = 5 } = req.query;

        const meds = await MedicationModel.getAll({
        name,
        page: parseInt(page, 10),
        limit: parseInt(limit, 10),
        });

        res.json(meds);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
  },

  async getById(req, res) {
    try {
      const med = await MedicationModel.getById(req.params.id);
      res.json(med);
    } catch (err) {
      res.status(404).json({ error: err.message });
    }
  },

  async create(req, res) {
    try {
        const { name, description, price, quantity, sku, category_id, supplier_id } = req.body;

        if (price < 0) {
            return res.status(400).json({ error: "Harga tidak dapat kurang dari 0" });
        }
        if (quantity < 0) {
            return res.status(400).json({ error: "Kuantitas tidak dapat kurang dari 0" });
        }

        const med = await MedicationModel.create({
            name,
            description,
            price,
            quantity,
            sku,
            category_id,
            supplier_id,
        });

        res.status(201).json(med);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
},

  async update(req, res) {
    try {
      const med = await MedicationModel.update(req.params.id, req.body);
      res.json(med);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async remove(req, res) {
    try {
      await MedicationModel.remove(req.params.id);
      res.json({ message: "Deleted successfully" });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
};

