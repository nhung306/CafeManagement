import { Card, CardContent, Grid, Typography } from "@mui/material";

export default function Dashboard() {
    return (
   <Grid container spacing={3}>
      <Grid item xs={4}>
        <Card>
          <CardContent>
            <Typography>Total Revenue</Typography>
            <Typography variant="h5">10,000,000 VND</Typography>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={4}>
        <Card>
          <CardContent>
            <Typography>Orders Today</Typography>
            <Typography variant="h5">120</Typography>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={4}>
        <Card>
          <CardContent>
            <Typography>Products</Typography>
            <Typography variant="h5">20</Typography>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  )
}