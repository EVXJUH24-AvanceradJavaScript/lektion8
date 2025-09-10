import {
  Box,
  Button,
  Heading,
  Image,
  Paragraph,
  ResponsiveContext,
} from "grommet";
import { useContext } from "react";

export function Hero() {
  const size = useContext(ResponsiveContext);

  return (
    <Box direction="row" align="center" justify="center" gap="1rem">
      <Box width="medium">
        <Heading level="1">Heading</Heading>
        <Paragraph>
          En kort beskrivning som förklarar vad sidan är till för
        </Paragraph>

        <Box direction="row" gap="1rem">
          <Button primary label="Call to Action" />
          <Button label="Learn More" />
        </Box>
      </Box>
      {size !== "small" && (
        <Box width="small">
          <Image src="https://v2.grommet.io/assets/Wilderpeople_Ricky.jpg" />
        </Box>
      )}
    </Box>
  );
}
