import {Button} from '@mui/material';

export default function Home() {
  return (
    <main>
      <div className="contain">
        <h1>Hello Metro Solver - default poppins</h1>
        <button className="button">Get Start</button>
        <h2 className="font-poppins">Hello Metro Solver - class poppins</h2>
        <p className="font-roboto">We are tech company - class roboto</p>

        <Button
          variant="contained"
          sx={{
            paddingX: '26px',
            paddingY: '10px',
            borderRadius: '8px',
            bgcolor: '#3ba334',
            fontFamily: 'poppins',
            fontWeight: '600',
          }}>
          Get Start
        </Button>

        <div className="card"></div>
      </div>
    </main>
  );
}
