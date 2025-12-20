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
    const { topicName, topicId } = await req.json();
    
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    console.log("Generating content for topic:", topicName);

    const prompt = `Buatkan konten promosi kesehatan untuk flyer apotek dengan topik "${topicName}".

ATURAN:
1. Judul: Maksimal 5 kata, menarik dan to the point
2. Subjudul: Maksimal 8 kata, menjelaskan manfaat utama
3. Tips: Berikan 3-4 tips praktis dan actionable, masing-masing 1-2 kalimat pendek

Format output (WAJIB ikuti format ini):
[JUDUL]
(tulis judul di sini)

[SUBJUDUL]
(tulis subjudul di sini)

[TIPS]
1. (tips pertama)
2. (tips kedua)
3. (tips ketiga)
4. (tips keempat - opsional)`;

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
            content: "Kamu adalah copywriter profesional yang ahli membuat konten promosi kesehatan untuk apotek. Buatkan konten yang singkat, jelas, dan mudah dipahami masyarakat umum." 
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

    // Parse the response
    let title = "";
    let subtitle = "";
    let tips: string[] = [];

    if (content) {
      const titleMatch = content.match(/\[JUDUL\]\s*([\s\S]*?)(?:\[SUBJUDUL\]|$)/i);
      const subtitleMatch = content.match(/\[SUBJUDUL\]\s*([\s\S]*?)(?:\[TIPS\]|$)/i);
      const tipsMatch = content.match(/\[TIPS\]\s*([\s\S]*?)$/i);

      if (titleMatch) {
        title = titleMatch[1].trim();
      }
      if (subtitleMatch) {
        subtitle = subtitleMatch[1].trim();
      }
      if (tipsMatch) {
        const tipsContent = tipsMatch[1].trim();
        // Parse numbered tips
        const tipLines = tipsContent.split('\n').filter((line: string) => line.trim());
        tips = tipLines.map((line: string) => {
          // Remove numbering like "1.", "2.", etc.
          return line.replace(/^\d+\.\s*/, '').trim();
        }).filter((tip: string) => tip.length > 0);
      }
    }

    return new Response(JSON.stringify({ title, subtitle, tips }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  } catch (error) {
    console.error("Error in generate-content function:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
