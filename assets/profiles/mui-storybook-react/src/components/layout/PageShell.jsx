import Container from '@mui/material/Container';

export function PageShell({ children = 'Page content', maxWidth = 'lg', ...props }) { return <Container component="main" maxWidth={maxWidth} {...props}>{children}</Container>; }
