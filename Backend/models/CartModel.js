import mongoose from 'mongoose'

const CartSchema = new mongoose.Schema({
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    Product: {
        type: Array,
        default: [{
            Quantity: {
                type: Number,
                min: 1,
            },
            Product_id: {
                type: Array,
                default: []
            }
        }],
        required: true,
    }
}, { collection: "cartDetail", timestamps: true });

const CartModel = mongoose.model("cartDetail", CartSchema);


export default CartModel;