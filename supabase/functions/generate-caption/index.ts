import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { topicName, topicTitle, tips } = await req.json();
    
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    console.log("Generating caption for topic:", topicName);

    const prompt = `Buatkan caption Instagram yang menarik untuk promosi kesehatan tentang topik "${topicName}" dengan judul "${topicTitle}".

Tips yang terkait:
${tips.map((tip: string, i: number) => `${i + 1}. ${tip}`).join('\n')}

ATURAN PENTING:
1. Caption harus antara 300-450 karakter (HITUNG dengan teliti!)
2. Gunakan bahasa Indonesia yang menarik dan mudah dipahami
3. Mulai dengan hook yang menarik perhatian
4. Sertakan call-to-action di akhir
5. Jangan gunakan emoji berlebihan, maksimal 3-4 emoji saja
6. Berikan 5-7 hashtag yang relevan di akhir caption

Format output:
[CAPTION]
(tulis caption di sini)

[HASHTAGS]
(tulis hashtag di sini, diawali dengan #)`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { 
            role: "system", 
            content: "Kamu adalah copywriter profesional yang ahli membuat caption Instagram untuk promosi kesehatan di apotek. Selalu pastikan caption antara 300-450 karakter." 
          },
          { role: "user", content: prompt }
        ],
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Silakan coba lagi nanti." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Credit habis. Silakan tambah credit di workspace." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      throw new Error("AI gateway error");
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    console.log("Generated content:", content);

    // Parse caption and hashtags
    let caption = "";
    let hashtags = "";

    if (content) {
      const captionMatch = content.match(/\[CAPTION\]\s*([\s\S]*?)(?:\[HASHTAGS\]|$)/i);
      const hashtagMatch = content.match(/\[HASHTAGS\]\s*([\s\S]*?)$/i);

      if (captionMatch) {
        caption = captionMatch[1].trim();
      }
      if (hashtagMatch) {
        hashtags = hashtagMatch[1].trim();
      }

      // Fallback if no format found
      if (!caption && !hashtags) {
        const parts = content.split(/(?=#\w)/);
        if (parts.length > 1) {
          caption = parts[0].trim();
          hashtags = parts.slice(1).join(' ').trim();
        } else {
          caption = content;
        }
      }
    }

    return new Response(JSON.stringify({ caption, hashtags }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  } catch (error) {
    console.error("Error in generate-caption function:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
