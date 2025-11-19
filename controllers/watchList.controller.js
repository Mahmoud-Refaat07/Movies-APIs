import { Movie, WatchList } from "../models/index.js";

export const addToWatchList = async (req, res) => {
  const watchList = await WatchList.create({
    movieId: +req.params.movieId,
    userId: req.user.id,
  });
  res.status(201).json(watchList);
};

export const getWatchList = async (req, res) => {
  const watchlist = await WatchList.findAll({
    where: { userId: req.user.id },
    include: [
      {
        model: Movie,
        as: "movie",
        attributes: ["id", "name"],
      },
    ],
  });
  res.json(watchlist);
};

export const removeFromWatchList = async (req, res) => {
  await WatchList.destroy({
    where: {
      userId: req.user.id,
      movieId: req.params.movieId,
    },
  });
  res.json({ message: "Movie Removed From Watchlist" });
};
