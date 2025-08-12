import { Box, Container, Divider, Stack, Typography, useMediaQuery, useTheme } from "@mui/material";
import ElectricBoltIcon from '@mui/icons-material/ElectricBolt';
import CreditScoreOutlinedIcon from '@mui/icons-material/CreditScoreOutlined';
import WorkspacePremiumOutlinedIcon from '@mui/icons-material/WorkspacePremiumOutlined';
import AccessAlarmOutlinedIcon from '@mui/icons-material/AccessAlarmOutlined';

function IconSection() {
    const theme = useTheme();
    return(
        <Container sx={{mt:3,  bgcolor: theme.palette.mode==="dark"? "#000": "#fff"}}>
            <Stack
                divider={useMediaQuery('(min-width: 600px)')? <Divider orientation="vertical" flexItem /> : null}
                sx={{flexWrap: "wrap"}}
                direction={"row"}
                alignItems={"center"}
                justifyContent={"space-between"}>
                
                <Box sx={{display: "flex",
                    gap: 3,
                    alignItems: "center",
                    width: 250,
                    flexGrow: 1,
                    justifyContent: useMediaQuery('(min-width: 600px)')? "center": "left",
                    py: 1.6
                    }}
                    >
                    <ElectricBoltIcon />
                    <Box>
                        <Typography variant="body1">
                            Fast Delivery
                        </Typography>
                        <Typography variant="body1" sx={{fontWeight: 300, color: theme.palette.text.secondary}}>
                            Start from $10
                        </Typography>
                    </Box>
                </Box>

                <Box sx={{display: "flex",
                    gap: 3,
                    alignItems: "center",
                    width: 250,
                    flexGrow: 1,
                    justifyContent: useMediaQuery('(min-width: 600px)')? "center": "left",
                    py: 1.6
                    }}>
                    <WorkspacePremiumOutlinedIcon />
                    <Box>
                        <Typography variant="body1">
                            Money guarantee
                        </Typography>
                        <Typography variant="body1" sx={{fontWeight: 300, color: theme.palette.text.secondary}}>
                            7 Days Back
                        </Typography>

                    </Box>
                </Box>

                <Box sx={{display: "flex",
                    gap: 3,
                    alignItems: "center",
                    width: 250,
                    flexGrow: 1,
                    justifyContent: useMediaQuery('(min-width: 600px)')? "center": "left",
                    py: 1.6
                    }}
                    >
                    <AccessAlarmOutlinedIcon />
                    <Box>
                        <Typography variant="body1">
                            365 Days
                        </Typography>
                        <Typography variant="body1" sx={{fontWeight: 300, color: theme.palette.text.secondary}}>
                            For free return
                        </Typography>
                    </Box>
                </Box>

                <Box sx={{display: "flex",
                    gap: 3,
                    alignItems: "center",
                    width: 250,
                    flexGrow: 1,
                    justifyContent: useMediaQuery('(min-width: 600px)')? "center": "left",
                    py: 1.6
                    }}
                    >
                    <CreditScoreOutlinedIcon/>
                    <Box>
                        <Typography variant="body1">
                            Payment
                        </Typography>
                        <Typography variant="body1" sx={{fontWeight: 300, color: theme.palette.text.secondary}}>
                            Secure system
                        </Typography>
                    </Box>
                </Box>
            </Stack>

        </Container>
    )
}

export default IconSection;