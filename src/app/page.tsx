import {
  Button,
  Column,
  Flex,
  Heading,
  Row,
  Text,
} from "@once-ui-system/core";

import { person } from "@/resources";

export default function Home() {
  return (
    <Flex
      fillWidth
      style={{ minHeight: "100vh" }}
      horizontal="center"
      vertical="center"
      padding="24"
    >
      <Column
        maxWidth="m"
        horizontal="center"
        align="center"
        gap="24"
      >
        <Heading
          variant="display-strong-xl"
          align="center"
        >
          {person.name}
        </Heading>

        <Text
          variant="heading-default-l"
          onBackground="neutral-weak"
          align="center"
        >
          {person.role}
        </Text>

        <Text
          variant="body-default-l"
          onBackground="neutral-weak"
          align="center"
          style={{ maxWidth: "680px" }}
        >
          Building reliable backend services, intelligent RAG applications,
          and cloud automation solutions using Python and Java.
        </Text>

        <Row
          gap="12"
          wrap
          horizontal="center"
        >
          <Button
            href="/resume.pdf"
            label="View Resume"
            variant="primary"
          />

          <Button
            href="/work"
            label="View Projects"
            variant="secondary"
          />
        </Row>

        <Column
          gap="8"
          horizontal="center"
          align="center"
        >
          <Text
            variant="body-default-m"
            onBackground="neutral-weak"
            align="center"
          >
            Email: srivarshitha25@gmail.com
          </Text>

          <Text
            variant="body-default-m"
            onBackground="neutral-weak"
            align="center"
          >
            Contact: +91 7032079589
          </Text>
        </Column>
      </Column>
    </Flex>
  );
}
