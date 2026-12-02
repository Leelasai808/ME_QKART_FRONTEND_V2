import { AddShoppingCartOutlined } from "@mui/icons-material";
import {
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Rating,
  Typography,
} from "@mui/material";
import React from "react";
import "./ProductCard.css";

const ProductCard = ({ product, handleAddToCart }) => {
  return (
    <Card className="card">
      <CardMedia
        component="img"
        image={product.image}
        alt={product.name}
      />

      <CardContent>

        <Typography>
          {product.name}
        </Typography>

        <Typography>
          ${product.cost}
        </Typography>

        <Rating
          value={product.rating}
          readOnly
        />

      </CardContent>

      <CardActions className="card-actions">

        <Button
          fullWidth
          variant="contained"
          startIcon={<AddShoppingCartOutlined />}
          className="card-button"
          onClick={() => handleAddToCart(product._id)}
        >
          Add to cart
        </Button>

      </CardActions>
    </Card>
  );
};

export default ProductCard;