// Local embedding model (Groq has no embeddings API). Weights are downloaded
// from Hugging Face on first use and cached on disk.
const EMBEDDING_MODEL = process.env.EMBEDDING_MODEL || 'Xenova/all-MiniLM-L6-v2';

let extractorPromise = null;

const getExtractor = () => {
  if (!extractorPromise) {
    extractorPromise = import('@huggingface/transformers')
      .then(({ pipeline, env }) => {
        // Serverless filesystems are read-only except /tmp
        if (process.env.VERCEL) {
          env.cacheDir = '/tmp/transformers-cache';
        }
        return pipeline('feature-extraction', EMBEDDING_MODEL);
      })
      .catch((error) => {
        extractorPromise = null;
        throw error;
      });
  }
  return extractorPromise;
};

const embed = async (text) => {
  const extractor = await getExtractor();
  const output = await extractor(text, { pooling: 'mean', normalize: true });
  return Array.from(output.data);
};

module.exports = { embed, EMBEDDING_MODEL };
