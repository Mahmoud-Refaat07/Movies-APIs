import { Movie } from "./movies.model.js";
import { User } from "./users.model.js";
import { Review } from "./reviews.model.js";
import { WatchList } from "./watchList.model.js";

const models = {
  User,
  Movie,
  Review,
  WatchList,
};

Object.keys(models).forEach((modelName) => {
  if (models[modelName].associate) {
    models[modelName].associate(models);
  }
});

export { User, Movie, Review, WatchList };
