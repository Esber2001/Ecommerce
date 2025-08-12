    import {
        Box,
        Button,
        Card,
        CardActions,
        CardContent,
        CardMedia,
        Container,
        Dialog,
        IconButton,
        Rating,
        Stack,
        Typography,
        useTheme,
    } from "@mui/material";
    import ToggleButton from "@mui/material/ToggleButton";
    import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
    import { useState } from "react";
    import AddShoppingCartOutlinedIcon from "@mui/icons-material/AddShoppingCartOutlined";
    import { Close } from "@mui/icons-material";
    import ProductDetails from "./ProductDetails";
    import { useGetProductByNameQuery } from "../../Redux/product";

    function Main() {

        const handleAlignment = (event, newValue) => {
            setmyDate(newValue)
        };

        const theme = useTheme();
        const [open, setOpen] = useState(false);

        const handleClickOpen = () => {
        setOpen(true);
        };

        const handleClose = () => {
            setOpen(false);
        };

        const allProductsAPI = "products?populate=*";
        const menCategoryAPI =
            "products?populate=*&filters[productCategory][$eq]=men";
        const womenCategoryAPI =
            "products?populate=*&filters[productCategory][$eq]=women";

        const [myDate, setmyDate] = useState(allProductsAPI);

        const { data, error, isLoading } = useGetProductByNameQuery(myDate);

        const [clickedProduct, setclickedProduct] = useState({});
        
        if (isLoading) {
            return <Typography variant="h6">LOADING................</Typography>;
        }

        if (error) {
            return (
            <Typography variant="h6">
            {
                // @ts-ignore
                error.message
            }
            </Typography>
            )
        }

        if (data) {
        return (
            <Container sx={{ py: 9 }}>
                <Stack
                    sx={{ mt: 9 }}
                    direction={"row"}
                    alignItems={"center"}
                    justifyContent={"space-between"}
                    flexWrap={"wrap"}
                    gap={3}
                >
                    {/* left side */}
                    <Box>
                    <Typography variant="h6">Selected Products</Typography>
                    <Typography fontWeight={300} variant="body1">
                        All our new arrivals in a exclusive brand selection
                    </Typography>
                    </Box>

                    {/* right side */}
                    <Box>
                    <ToggleButtonGroup
                        color="error"
                        value={myDate}
                        exclusive
                        onChange={handleAlignment}
                        aria-label="text alignment"
                        sx={{
                        ".Mui-selected": {
                            border: "1px solid rgba(233, 69, 96, 0.5) !important",
                            color: "#e94560",
                            backgroundColor: "initial",
                        },
                        }}
                    >
                        <ToggleButton
                        sx={{ color: theme.palette.text.primary }}
                        className="myButton"
                        value={allProductsAPI}
                        aria-label="left aligned"
                        >
                        All Products
                        </ToggleButton>

                        <ToggleButton
                        sx={{
                            mx: "16px !important",
                            color: theme.palette.text.primary,
                        }}
                        className="myButton"
                        value={menCategoryAPI}
                        aria-label="centered"
                        >
                        MEN category
                        </ToggleButton>

                        <ToggleButton
                        sx={{ color: theme.palette.text.primary }}
                        className="myButton"
                        value={womenCategoryAPI}
                        aria-label="right aligned"
                        >
                        Women category
                        </ToggleButton>
                    </ToggleButtonGroup>
                    </Box>
                </Stack>

                <Stack
                    direction={"row"}
                    flexWrap={"wrap"}
                    justifyContent={"space-between"}
                >
                    {data.data.map((item) => {
                    return (
                        <Card
                        key={item.id}
                        sx={{
                            maxWidth: 333,
                            mt: 6,
                            ":hover .MuiCardMedia-root": {
                            rotate: "1deg",
                            scale: "1.1",
                            transition: "0.35s",
                            },
                        }}
                        >
                        <CardMedia
                            sx={{ height: 277 }}
                            // @ts-ignore
                            image={`${import.meta.env.VITE_BASE_URL_KEY}${item.productImg[0].url}`}

                            // image={
                            //     item.productImg && item.productImg.length > 0
                            //     ? `${import.meta.env.VITE_BASE_URL_KEY}${item.productImg[0].url}`
                            //     : "https://via.placeholder.com/300x300"
                            //     }
                            title="green iguana"
                        />
                        <CardContent>
                            <Stack
                            direction={"row"}
                            justifyContent={"space-between"}
                            alignItems={"center"}
                            >
                            <Typography gutterBottom variant="h6" component="div">
                                {item.productTitle}
                            </Typography>
                            <Typography variant="subtitle1" component="p">
                                ${item.productPrice}
                            </Typography>
                            </Stack>
                            <Typography>{item.productDescription}</Typography>
                        </CardContent>

                        <CardActions sx={{ justifyContent: "space-between" }}>
                            <Button
                            sx={{ textTransform: "capitalize" }}
                            size="large"
                            onClick={() =>{
                                handleClickOpen();
                                setclickedProduct(item);
                            }}
                            >
                            <AddShoppingCartOutlinedIcon
                                sx={{ mr: 1 }}
                                fontSize="small"
                            />
                            Add to Cart
                            </Button>

                            <Rating
                            precision={0.5}
                            name="read-only"
                            value={item.productRating}
                            readOnly
                            />
                        </CardActions>
                        </Card>
                    );
                    })}
                </Stack>

                <Dialog
                    sx={{ ".MuiPaper-root": { minWidth: { xs: "95%", md: 800 } } }}
                    open={open}
                    onClose={handleClose}
                    aria-labelledby="alert-dialog-title"
                    aria-describedby="alert-dialog-description"
                >
                    <IconButton
                    sx={{
                        ":hover": { rotate: "180deg", transition: "0.5s", color: "red" },
                        position: "absolute",
                        top: 0,
                        right: 10,
                    }}
                    onClick={handleClose}
                    >
                    <Close />
                    </IconButton>

                    <ProductDetails clickedProduct={clickedProduct} />
                </Dialog>
            </Container>
        );
        }
    }

    export default Main;
