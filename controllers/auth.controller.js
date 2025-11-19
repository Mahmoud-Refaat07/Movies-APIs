import bcrypt from "bcrypt";
import { User } from "../models/index.js";
import { generateToken } from "../utils/helpers.js";

export const register = async (req, res) => {
  const user = await User.findOne({ where: { email: req.body.email } });
  if (user) {
    res.status(400).json({ message: "User Already Exists" });
    return;
  }

  const hashedPassword = await bcrypt.hash(req.body.password, 10);

  const newUser = await User.create({
    name: req.body.name,
    email: req.body.email,
    password: hashedPassword,
  });

  const token = generateToken(newUser.id);
  console.log(token);

  res.status(200).json({
    token,
    user: {
      id: newUser.id,
      name: newUser.name,
    },
  });
};

export const login = async (req, res) => {
  const user = await User.findOne({ where: { email: req.body.email } });

  if (!user) {
    res.status(400).json({ error: "User Not Found" });
  }

  const cryptedPassword = await bcrypt.compare(
    req.body.password,
    user.password
  );

  if (!cryptedPassword) {
    res.status(400).json({ error: "Invalid Password" });
  }

  const token = generateToken(user.id);

  res
    .status(200)
    .json({ token, user: { id: user.id, user: user.name, email: user.email } });
};

export const getCurrentUser = async (req, res) => {
  console.log(req.user);
  const user = await User.findByPk(req.user.id);

  if (!user) {
    return res.status(404).json({ message: "User Not Found" });
  }
  res.json({ id: user.id, name: user.name, email: user.email });
};
