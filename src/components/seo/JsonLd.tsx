type JsonLdData = Record<string, unknown>;

type Props = {
  data: JsonLdData | JsonLdData[];
};

export function JsonLd({ data }: Props) {
  const payload = Array.isArray(data) ? data : [data];

  return (
    <>
      {payload.map((item, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
        />
      ))}
    </>
  );
}
