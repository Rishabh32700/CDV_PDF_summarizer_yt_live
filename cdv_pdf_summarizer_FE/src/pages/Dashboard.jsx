import React from "react";
import Layout from "../components/Layout";
import { cardMockData } from "../mockData/mockdata";

import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";

const Dashboard = () => {
  return (
    <Layout>
      <div>
        <div className="header">
          <h1>Dashboard</h1>
          <p>Welcome back! Here's an overview of your study progress.</p>
        </div>
        <div className="cardsContainer">
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              "& > :not(style)": {
                m: 1,
                width: 128,
                height: 128,
              },
            }}>
            {cardMockData?.map((ele, idx) => {
              return (
                <>
                  <Paper key={ele.id} elevation={3}>
                    <div>{/* {ele.imgUrl} */}</div>
                    <div>
                      <h4>{ele.heading}</h4>
                      <p>{ele.qutn}</p>
                    </div>
                  </Paper>
                </>
              );
            })}
          </Box>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
