from app.schemas.product import ProductCreate, ProductResponse


class ProductRepository:
    async def list_products(self) -> list[ProductResponse]:
        return []

    async def create_product(self, payload: ProductCreate) -> ProductResponse:
        return ProductResponse(
            product_id="product_placeholder",
            status="active",
            **payload.model_dump(),
        )

