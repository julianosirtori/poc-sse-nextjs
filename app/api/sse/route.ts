import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    const params = new URL(request.url).searchParams;
    const token = params.get("token");
    console.log('Token ----->', token);

    let interval: NodeJS.Timeout;
    const stream = new ReadableStream({
        async start(controller) {
            let counter = 0;
            const encoder = new TextEncoder();
            interval = setInterval(() => {
                counter++;
                const data = `data: Message ${counter}\n\n`;
                controller.enqueue(encoder.encode(data));
            }, 1000);
        },
        cancel() {
            clearInterval(interval);
        }
    })

    return new NextResponse(stream, {
        headers: {
        "Access-Control-Allow-Origin": "*",
        "Cache-Control": "no-cache, no-transform",
        Connection: "keep-alive",
        "Content-Type": "text/event-stream",
        },
        status: 200,
    });
}