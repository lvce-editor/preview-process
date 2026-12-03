import type { HandlerOptions } from '../HandlerOptions/HandlerOptions.ts'
import type { RequestOptions } from '../RequestOptions/RequestOptions.ts'
import * as CrossOriginEmbedderPolicy from '../CrossOriginEmbedderPolicy/CrossOriginEmbedderPolicy.ts'
import * as CrossOriginResourcePolicy from '../CrossOriginResourcePolicy/CrossOriginResourcePolicy.ts'
import * as GenerateEtag from '../GenerateEtag/GenerateEtag.ts'
import * as GetContentSecurityPolicyDocument from '../GetContentSecurityPolicyDocument/GetContentSecurityPolicyDocument.ts'
import * as GetContentType from '../GetContentType/GetContentType.ts'
import * as HttpHeader from '../HttpHeader/HttpHeader.ts'
import * as MatchesEtag from '../MatchesEtag/MatchesEtag.ts'
import { NotModifiedResponse } from '../Responses/NotModifiedResponse.ts'
import { ServerErrorResponse } from '../Responses/ServerErrorResponse.ts'

export const handleIndexHtml = async (request: RequestOptions, options: HandlerOptions): Promise<Response> => {
  try {
    if (!options.iframeContent) {
      throw new Error('iframe content is required')
    }

    const contentType = GetContentType.getContentType('/test/index.html')
    const csp = GetContentSecurityPolicyDocument.getContentSecurityPolicyDocument(options.contentSecurityPolicy)
    const headers: Record<string, string> = {
      [HttpHeader.ContentSecurityPolicy]: csp,
      [HttpHeader.ContentType]: contentType,
      [HttpHeader.CrossOriginEmbedderPolicy]: CrossOriginEmbedderPolicy.value,
      [HttpHeader.CrossOriginResourcePolicy]: CrossOriginResourcePolicy.CrossOrigin,
    }

    if (options.etag) {
      const etag = GenerateEtag.generateEtag(options.iframeContent)
      if (MatchesEtag.matchesEtag(request, etag)) {
        return new NotModifiedResponse(etag, headers)
      }
      headers[HttpHeader.Etag] = etag
    }

    return new Response(options.iframeContent, {
      headers,
    })
  } catch (error) {
    console.error(`[preview-server] ${error}`)
    return new ServerErrorResponse()
  }
}
