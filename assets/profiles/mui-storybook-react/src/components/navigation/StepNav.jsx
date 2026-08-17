import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Stepper from '@mui/material/Stepper';

export function StepNav({ steps = ['Choose', 'Build', 'Verify'], activeStep = 1, ...props }) { return <Stepper activeStep={activeStep} {...props}>{steps.map((step) => <Step key={step}><StepLabel>{step}</StepLabel></Step>)}</Stepper>; }
