import React from 'react'
import Layout from '../components/Layout'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';

const Flashcards = () => {
  return (
    <Layout>

    <div>
      <div className="header">
        <h1>Flashcards</h1>
        <p>Review and study with your flashcards</p>
      </div>
      <div style={{width:"100%", border:"2px solid red", display:"flex", justifyContent:"space-between", height:"60vh", overflow:"scroll" }}>
        <div style={{width:"30%", height:"100%", border:"2px solid blue" }} className="rightDiv">

        </div>
        <div style={{width:"65%", height:"100%", border:"2px solid blue",display:"flex", justifyContent:"center", alignItems:"center" }}  className="leftDiv">
 <Card sx={{ maxWidth: 645, height: "90%" }}>
      <CardActionArea style={{height:"100%"}}>
        <CardMedia
          component="img"
          height="140"
          image="/static/images/cards/contemplative-reptile.jpg"
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            Lizard
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Lizards are a widespread group of squamate reptiles, with over 6,000
            species, ranging across all continents except Antarctica
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
        </div>
      </div>
    </div>

    </Layout>
  )
}

export default Flashcards
