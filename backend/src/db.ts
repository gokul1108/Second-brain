
import mongoose from "mongoose";


const MONGO_URI = "mongodb://localhost:27017/brain";
mongoose.connect(MONGO_URI);
const Schema = mongoose.Schema;
const contentTypes = ["image", "video", "audio", "article"];


const UserSchema = new Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});
export const UserModel = mongoose.model("User", UserSchema);

const tagSchema = new Schema({
  title: { type: String, required: true },
});

export const TagModel = mongoose.model("Tag", tagSchema);

const contentSchema = new Schema({
    link: { type: String, required: true },
    title: { type: String, required: true },
    type: { type: String, enum: contentTypes, required: true },
    userId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
        validate: async (value: mongoose.Types.ObjectId) => {
            const user = await UserModel.exists({ _id: value });
            if (!user) throw new Error("User not found");
        },
    },
    tags: [{ type: Schema.Types.ObjectId, ref: "Tag" }],
});
export const ContentModel = mongoose.model("Content", contentSchema);

const linkSchema = new Schema({
  hash: { type: String, required: true },
  userId: { type: mongoose.Types.ObjectId, ref: "User", required: true, unique: true },
});
export const LinkModel = mongoose.model("Link", linkSchema);