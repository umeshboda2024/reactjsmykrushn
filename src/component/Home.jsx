import React from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
function Home() {
  return (
    <>
      <Box marginTop={5}paddingBottom={15} sx={{borderBottom:"1px solid #524dd3"}}>
        <Container maxWidth="lg">
          <Box>
            <Grid container spacing={4} alignItems="center">
              <Grid item xs={12} size={6}>
                <Typography
                  variant="h2"
                  sx={{
                    lineHeight: 1.3,
                    fontWeight: 700,
                    fontSize: { xs: "2.5rem", md: "3.5rem" },
                    mb: 3,
                  }}
                >
                  Transform Your Digital Presence
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ fontSize: "1.2rem", lineHeight: 1.6, mb: 4 }}
                >
                  We create innovative digital solutions that drive growth and
                  elevate your brand. From web development to digital marketing,
                  we're your partners in digital transformation.
                </Typography>

                <Button
                  variant="contained"
                  sx={{
                    borderRadius: "35px",
                    margin: "5px",
                    padding: "15px",
                    backgroundColor: "#524dd3",
                    border: "2px solid #524dd3",
                    fontSize: "18px",
                  }}
                >
                  Get Started
                </Button>
                <Button
                  variant="outlined"
                  sx={{
                    borderRadius: "35px",
                    margin: "8px",
                    padding: "15px",
                    border: "2px solid #524dd3",
                    color: "#524dd3",
                    fontSize: "18px",
                  }}
                >
                  Our Work
                </Button>

                <Box
                  sx={{
                    display: "flex",
                    gap: "20px",
                    textAlign: "center",
                    margin: "10px",
                    marginTop: "25px",
                  }}
                >
                  <Box>
                    <Typography variant="h4" fontWeight={700}>
                  150
                </Typography>
                <Typography variant="body2">Projects Completed</Typography>
                  </Box>
                  <Box>
                   <Typography variant="h4" fontWeight={700}>
                  95
                </Typography>
                <Typography variant="body2">Client Satisfaction</Typography>
                  </Box>
                  <Box>
                   <Typography variant="h4" fontWeight={700}>
                  24
                </Typography>
                <Typography variant="body2">Team Members</Typography>
                  </Box>
                </Box>
              </Grid>
              <Grid size={6}>
                <Box>
                  <img
                    src="https://bootstrapmade.com/content/demo/Clarity/assets/img/misc/misc-16.webp"
                    style={{ width: "100%", borderRadius: "12px" }}
                  />
                </Box>
              </Grid>
            </Grid>
          </Box>
        </Container>
      </Box>
    </>
  );
}

export default Home;
