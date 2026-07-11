import { Box, useTheme, Typography } from '@mui/material';
import Header from '../../components/Header';
import { ExpandMoreOutlined } from '@mui/icons-material';
import { tokens } from '../../theme';

//Accordion creates foldable lists
import { AccordionSummary, Accordion, AccordionDetails } from '@mui/material';

const FAQ = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  return (
    <Box m="20px">
      <Header title="FAQ" subtitle="Frequently Asked Questions Page" />

      <Accordion defaultExpanded>
        <AccordionSummary expandIcon={<ExpandMoreOutlined />}>
          <Typography color={colors.greenAccent[500]}>
            Important Question 1
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quod
            minima voluptatum dolores praesentium distinctio excepturi magni
            esse exercitationem numquam natus. Fuga facere blanditiis culpa
            maxime, omnis officia neque ducimus pariatur!
          </Typography>
        </AccordionDetails>
      </Accordion>

      <Accordion defaultExpanded>
        <AccordionSummary expandIcon={<ExpandMoreOutlined />}>
          <Typography color={colors.greenAccent[500]}>
            Important Question 2
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quod
            minima voluptatum dolores praesentium distinctio excepturi magni
            esse exercitationem numquam natus. Fuga facere blanditiis culpa
            maxime, omnis officia neque ducimus pariatur!
          </Typography>
        </AccordionDetails>
      </Accordion>

      <Accordion defaultExpanded>
        <AccordionSummary expandIcon={<ExpandMoreOutlined />}>
          <Typography color={colors.greenAccent[500]}>
            Important Question 3
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quod
            minima voluptatum dolores praesentium distinctio excepturi magni
            esse exercitationem numquam natus. Fuga facere blanditiis culpa
            maxime, omnis officia neque ducimus pariatur!
          </Typography>
        </AccordionDetails>
      </Accordion>

      <Accordion defaultExpanded>
        <AccordionSummary expandIcon={<ExpandMoreOutlined />}>
          <Typography color={colors.greenAccent[500]}>
            Important Question 4
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quod
            minima voluptatum dolores praesentium distinctio excepturi magni
            esse exercitationem numquam natus. Fuga facere blanditiis culpa
            maxime, omnis officia neque ducimus pariatur!
          </Typography>
        </AccordionDetails>
      </Accordion>

      <Accordion defaultExpanded>
        <AccordionSummary expandIcon={<ExpandMoreOutlined />}>
          <Typography color={colors.greenAccent[500]}>
            Important Question 5
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quod
            minima voluptatum dolores praesentium distinctio excepturi magni
            esse exercitationem numquam natus. Fuga facere blanditiis culpa
            maxime, omnis officia neque ducimus pariatur!
          </Typography>
        </AccordionDetails>
      </Accordion>

      <Accordion defaultExpanded>
        <AccordionSummary expandIcon={<ExpandMoreOutlined />}>
          <Typography color={colors.greenAccent[500]}>
            Important Question 6
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quod
            minima voluptatum dolores praesentium distinctio excepturi magni
            esse exercitationem numquam natus. Fuga facere blanditiis culpa
            maxime, omnis officia neque ducimus pariatur!
          </Typography>
        </AccordionDetails>
      </Accordion>
    </Box>
  );
};

export default FAQ;
