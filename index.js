const express=require('express');
const {connectToMongoDB}=require('./connect');
const urlRoute=require('./routes/url');
const URL = require('./models/url');

const app=express();
const port=8000;

connectToMongoDB('mongodb://localhost:27017/short-url')
.then(() => {
    console.log('Connected to MongoDB');
})
.catch((err) => {
    console.error('Failed to connect to MongoDB', err);
    process.exit(1);
});

app.use(express.json());

app.use("/url",urlRoute);

app.get('/:shortId', async (req,res) => {
    const shortId=req.params.shortId;
  const entry=  await URL.findOneAndUpdate(
   {
        shortId
    },
    { 
        $push: { 
         visitHistory: {
            timestamp: Date.now(),
         },
          },
         }
    );

    res.redirect(entry.redirectUrl);
});

app.listen(port, () =>{
    console.log(`Server is running on http://localhost:${port}`);
});
