import React, { useState } from "react";
import {
  Box,
  Button,
  FormGroup,
  Label,
  Input,
  Text,
} from "@adminjs/design-system";
import { ActionProps } from "adminjs";
import axios from "axios";

const sendNotificationAction = (props: ActionProps) => {
  const { records } = props;
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [status, setStatus] = useState<"success" | "error" | null>(null);

  const handleSendNotification = () => {
    if (records?.length === 0) {
      return;
    }

    records?.map((record) => {
      axios
        .post(`${process.env.REACT_APP_BACKEND_BASE_URL}/v3/notification/send-to-userid`, {
          title: title,
          text: body,
          userId: String(record.id),
        })
        .then((response) => {
          console.log("Notification sent successfully:", response.data);
          setStatus("success");
        })
        .catch((error) => {
          console.error("Error sending notification:", error);
          setStatus("error");
        });
    });
  };

  return (
    <Box
      flex
      flexDirection={"column"}
      justifyContent='center'
      alignItems='center'
      height='50vh'
    >
      {status && (
        <Box>
          {status === "success" && (
            <Text mt='lg' color='green'>
              Notification sent successfully!
            </Text>
          )}
          {status === "error" && (
            <Text mt='lg' color='red'>
              Error sending notification.
            </Text>
          )}
        </Box>
      )}
      <Box
        variant='white'
        width={1 / 2}
        boxShadow='card'
        p='xxl'
        bgcolor='#404040'
        borderRadius='12px'
      >
        <FormGroup>
          <Label>Notification Title</Label>
          <Input
            name='title'
            value={title}
            onChange={(e: any) => setTitle(String(e.target.value))}
          />
        </FormGroup>
        <FormGroup>
          <Label>Notification Body</Label>
          <Input
            name='body'
            value={body}
            onChange={(e: any) => setBody(String(e.target.value))}
          />
        </FormGroup>
        <Button mt='lg' variant='primary' onClick={handleSendNotification}>
          Send Notification
        </Button>
      </Box>
    </Box>
  );
};

export default sendNotificationAction;
