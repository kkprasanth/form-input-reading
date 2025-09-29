import { http, HttpResponse } from "msw";

export const handlers = [
  http.post("/", async ({ request }) => {
    const reqBody = await request.json();

    return HttpResponse.json(
      { message: "Form submitted successfully!", data: reqBody },
      { status: 200 }
    );
  }),
];
