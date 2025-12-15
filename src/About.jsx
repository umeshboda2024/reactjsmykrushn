import React from "react";
import Box from "@mui/material/Box";

import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { GoCheckCircleFill } from "react-icons/go";


function About() {
  return (
    <>
      <Box paddingBottom={15} sx={{ mt: 5, px: 2, backgroundColor: "#05071e", }}>
        <Grid container spacing={4} alignItems="flex-start">
          <Grid size={5}>
            <Box>
              <Typography variant="h6" color="primary" gutterBottom marginBottom={3}>
                Discover Our Story
              </Typography>
              <Typography variant="h4" fontWeight="bold" gutterBottom marginBottom={4}>
                Innovative Solutions for a Digital-First World
              </Typography>
              <Typography variant="body1" gutterBottom marginBottom={4}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat.
              </Typography>
              <Box
                component="ul"
                sx={{ pl: 2, mt: 2, "& li": { mb: 2.3 }, listStyle: "none", alignItems:"flex-start",}}
               gutterBottom marginBottom={4}>
                <li>
                  <GoCheckCircleFill  color="#524dd3" style={{marginRight:"10px",fontSize:"20px"}}/>
                  Excepteur sint occaecat cupidatat non proident.
                </li>
                <li>
                  <GoCheckCircleFill color="#524dd3" style={{marginRight:"10px" ,fontSize:"20px"}} />
                  Nemo enim ipsam voluptatem quia voluptas sit.
                </li>
                <li>
                  <GoCheckCircleFill  color="#524dd3" style={{marginRight:"10px" ,fontSize:"20px"}} />
                  Duis aute irure dolor in reprehenderit in voluptate velit.
                </li>
              </Box>
               <Box sx={{ flexGrow: 0, marginTop:"25px" }}>
             <Button variant="contained" sx={{borderRadius:"25px",backgroundColor:"#524dd3", padding:"15px"}}>Discover More</Button>
              </Box>
            </Box>
          </Grid>
          <Grid size={7}>
            <Box position={"relative"} padding={6}>
              <Box>
                <img
                  src="https://bootstrapmade.com/content/demo/Clarity/assets/img/about/about-9.webp"
                  alt=""
                  style={{
                    width: "100%",
                    borderRadius: "12px",
                    boxShadow: "0 10px 30px rgba(232,231,247,0.4)",
                  }}
                />
              </Box>
              <Box
                position={"absolute"}
                bottom={0}
                left={0}
                width={300}
                zIndex={3}
              >
                <img
                  src="https://bootstrapmade.com/content/demo/Clarity/assets/img/about/about-square-8.webp"
                  alt=""
                  style={{
                    width: "100%",
                    borderRadius: "8px",
                    boxShadow: "0 10px 30px rgba(232,231,247,0.4)",
                  }}
                />
              </Box>
              <Box
                position={"absolute"}
                top={0}
                right={0}
                display={"flex"}
                gap={3}
                sx={{
                  color: "#524dd3",
                  backgroundColor: "#131428",
                  boxShadow: "0 10px 30px rgba(82,77,211,0.3)",
                  borderRadius: "8px",
                  padding: "18px",
                }}
              >
                <Box textAlign={"center"}>
                  <Typography variant="h3">20+</Typography>
                  <Typography variant="body2">Years of Expertise</Typography>
                </Box>
                <Box textAlign={"center"}>
                  <Typography variant="h3">500+</Typography>
                  <Typography variant="body2">Happy Clients</Typography>
                </Box>  
              </Box> 
            </Box>
          </Grid>
        </Grid>
        
      </Box>
    </>
  );
}

export default About;
