import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { passportJwtSecret } from 'jwks-rsa';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(config: ConfigService) {
    const realmUrl = `${config.get('KEYCLOAK_URL')}/realms/${config.get('KEYCLOAK_REALM')}`;
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      algorithms: ['RS256'],
      issuer: realmUrl,
      secretOrKeyProvider: passportJwtSecret({
        cache: true,
        rateLimit: true,
        jwksUri: `${realmUrl}/protocol/openid-connect/certs`,
      }),
    });
  }

  validate(payload: any) {
    return {
      id: payload.sub,
      email: payload.email,
      name: payload.name,
      roles: payload.realm_access?.roles ?? [],
    };
  }
}
