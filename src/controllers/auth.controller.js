import { authenticateUser, getUserById, registerUser } from '../services/auth.service.js';

export const register = async (req, res) => {
  const result = await registerUser(req.body);
  res.status(201).json(result);
};

export const login = async (req, res) => {
  const result = await authenticateUser(req.body);
  res.status(200).json(result);
};

export const me = async (req, res) => {
  const user = await getUserById(req.userId);
  res.status(200).json({ user });
};
