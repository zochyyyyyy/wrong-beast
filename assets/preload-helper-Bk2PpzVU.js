import{A as e,An as t,Ar as n,At as r,B as i,C as a,Cr as o,Ct as s,D as c,Dr as l,Dt as u,E as d,Er as f,Et as p,F as m,Fn as h,Fr as g,Gn as _,Hn as v,In as y,Ir as b,It as x,Jn as S,Kn as C,Kt as w,L as T,Lt as E,Mr as D,N as O,Nn as k,Nr as A,Nt as j,O as M,On as N,Or as P,Ot as ee,P as te,Pn as F,Pr as I,Pt as L,Qt as R,R as ne,Rt as re,S as z,Sr as ie,St as ae,T as oe,Tr as se,U as ce,Un as le,Ut as ue,V as de,W as fe,Xt as pe,Yn as me,Zn as he,Zt as ge,_ as _e,_r as ve,br as ye,bt as be,c as xe,cr as Se,dt as Ce,f as we,fr as Te,ft as Ee,g as et,gr as tt,h as nt,hr as rt,i as it,jr as at,jt as ot,k as st,kn as ct,kr as lt,kt as ut,l as dt,lr as ft,lt as B,m as pt,mr as mt,nt as ht,o as gt,or as V,pt as _t,rr as vt,rt as yt,s as bt,sr as xt,u as St,ur as Ct,ut as wt,v as Tt,vr as Et,w as en,wr as tn,wt as nn,x as rn,xt as an,yr as H,yt as U}from"./three.core-eAyDsqm2.js";function on(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function sn(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var W={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},cn=class extends o{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new a(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new xe(5,5,5),i=new _({name:`CubemapFromEquirect`,uniforms:se(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new an(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=B),new rn(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ln=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new rn(1,10,null),this._boxMesh=new an(new xe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=pn(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fn(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pn(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fn(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function un(e,t,n){return new cn(e,{minFilter:wt,generateMipmaps:t,type:fe,colorSpace:Ee,depthBuffer:n})}function dn(e,t,n){return new _({name:e,uniforms:t,vertexShader:W.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function fn(e){return dn(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function pn(e){return dn(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var mn=256,hn=256,gn=512,_n=class{constructor(e){this._cubeMapGenerator=new ln(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(lt(6/i),16),mn),o=Math.min(2*a,hn),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=un(a,!1,!1),n.texture.minFilter=B);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=vn());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(lt(n),hn),gn);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=un(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function vn(){return dn(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var G={common:{diffuse:{value:new _e(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new _e(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new _e(0xffffff)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},yn={basic:{uniforms:A([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:W.meshbasic_vert,fragmentShader:W.meshbasic_frag},lambert:{uniforms:A([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new _e(0)},envMapIntensity:{value:1}}]),vertexShader:W.meshlambert_vert,fragmentShader:W.meshlambert_frag},phong:{uniforms:A([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:W.meshphong_vert,fragmentShader:W.meshphong_frag},standard:{uniforms:A([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:W.meshphysical_vert,fragmentShader:W.meshphysical_frag},toon:{uniforms:A([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new _e(0)}}]),vertexShader:W.meshtoon_vert,fragmentShader:W.meshtoon_frag},matcap:{uniforms:A([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:W.meshmatcap_vert,fragmentShader:W.meshmatcap_frag},points:{uniforms:A([G.points,G.fog]),vertexShader:W.points_vert,fragmentShader:W.points_frag},dashed:{uniforms:A([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:W.linedashed_vert,fragmentShader:W.linedashed_frag},depth:{uniforms:A([G.common,G.displacementmap]),vertexShader:W.depth_vert,fragmentShader:W.depth_frag},normal:{uniforms:A([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:W.meshnormal_vert,fragmentShader:W.meshnormal_frag},sprite:{uniforms:A([G.sprite,G.fog]),vertexShader:W.sprite_vert,fragmentShader:W.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:W.background_vert,fragmentShader:W.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:W.backgroundCube_vert,fragmentShader:W.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:W.cube_vert,fragmentShader:W.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:W.equirect_vert,fragmentShader:W.equirect_frag},distance:{uniforms:A([G.common,G.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:W.distance_vert,fragmentShader:W.distance_frag},shadow:{uniforms:A([G.lights,G.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:W.shadow_vert,fragmentShader:W.shadow_frag}};yn.physical={uniforms:A([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:W.meshphysical_vert,fragmentShader:W.meshphysical_frag};var bn={r:0,b:0,g:0},xn=new be,Sn=new U;Sn.set(-1,0,0,0,1,0,0,0,1);function Cn(e,t,n,r,i,a){let o=new _e(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new _n(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function v(t,r){t.getRGB(bn,at(e)),n.buffers.color.setClear(bn.r,bn.g,bn.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,v(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,v(o,s)},render:function(t){let r=!1,i=h(t);i===null?v(o,s):i&&i.isColor&&(v(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new an(new xe(1,1,1),new _({name:`BackgroundCubeMaterial`,uniforms:se(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(xn.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Sn),l.material.toneMapped=Tt.getTransfer(i.colorSpace)!==le,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new an(new re(2,2),new _({name:`BackgroundMaterial`,uniforms:se(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Tt.getTransfer(i.colorSpace)!==le,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function wn(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function Tn(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function En(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(g(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&g(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&g(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),y=e.getParameter(e.MAX_SAMPLES),b=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:_,maxFragmentUniforms:v,maxSamples:y,samples:b}}function er(e){let t=this,n=null,r=0,i=!1,a=!1,o=new E,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var tr=256,nr=3,rr=20,ir=256,ar=16,or=3,sr=new H,cr=new _e,lr=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ln(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=sr}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(cr));let h=new rn(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(tr,lt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?tr:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=un(e,!1,!1),n=Math.log2(e)-nr;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=un(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ur(),this._integrationMaterial=dr());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ar);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-or)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ir*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=fr());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function ur(){return dn(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ir}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function dr(){return dn(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ar}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function fr(){return dn(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rr}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function pr(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new cn(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new lr(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new lr(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function mr(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&b(`WebGLRenderer: `+e+` extension not supported.`),t}}}function hr(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?Se:xt)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function gr(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function _r(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:P(`WebGLInfo: Unknown draw mode:`,r)}}}}function vr(e,t,n){let r=new WeakMap,i=new ye;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,f=r.get(o);if(f===void 0||f.count!==u){f!==void 0&&f.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=o.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*u),_=new d(g,m,h,u);_.type=ne,_.needsUpdate=!0;let v=p*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}f={count:u,texture:_,size:new Et(m,h)},r.set(o,f);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}}}function yr(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var br={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function xr(n,r,i,a,s,c){let l=new o(r,i,{type:n,depthBuffer:s,stencilBuffer:c,samples:a?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),u=null,d=null,f=null,p=new St;p.setAttribute(`position`,new T([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute(`uv`,new T([0,2,0,0,2,0],2));let m=new t({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new an(p,m),g=new L(-1,1,1,-1,0,1),_=null,v=null,y=!1,b,x=null,S=[],C=!1,w=performance.now();this.setSize=function(e,t){l.setSize(e,t),u!==null&&u.setSize(e,t),d!==null&&d.setSize(e,t);for(let n=0;n<S.length;n++){let r=S[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(t){S=t,C=S.length>0&&S[0].isRenderPass===!0;let n=l.width,r=l.height;S.length>0&&u===null&&(u=new o(n,r,{type:fe,depthBuffer:!1,stencilBuffer:!1}),d=new o(n,r,{type:fe,depthBuffer:!1,stencilBuffer:!1}));let i=s===!0&&S.some(e=>e.needsDepthTexture===!0);i!==(l.depthTexture!==null)&&(i===!0&&f===null&&(f=new e(n,r),c===!0&&(f.format=st,f.type=Te)),l.dispose(),l.depthTexture=i?f:null,l.resolveDepthBuffer=i,l.storeMultisampledDepthBuffer=i);for(let e=0;e<S.length;e++){let t=S[e];t.setSize&&t.setSize(n,r),i&&t.needsDepthTexture===!0&&t.setDepthTexture&&t.setDepthTexture(f)}},this.begin=function(e,t){if(y||e.toneMapping===0&&S.length===0)return!1;if(x=t,t!==null){let e=t.width,n=t.height;(l.width!==e||l.height!==n)&&this.setSize(e,n)}return C===!1&&e.setRenderTarget(l),b=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return C},this.end=function(e){e.toneMapping=b,y=!0;let t=performance.now(),n=(t-w)/1e3;w=t;let r=l,i=u;for(let t=0;t<S.length;t++){let a=S[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===u?d:u))}if(_!==e.outputColorSpace||v!==e.toneMapping){_=e.outputColorSpace,v=e.toneMapping,m.defines={},Tt.getTransfer(_)===`srgb`&&(m.defines.SRGB_TRANSFER=``);let t=br[v];t&&(m.defines[t]=``),m.needsUpdate=!0}m.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(x),e.render(h,g),x=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){l.dispose(),u!==null&&u.dispose(),d!==null&&d.dispose(),f!==null&&f.dispose(),p.dispose(),m.dispose()}}var Sr=new vt,Cr=new e(1,1),wr=new z(1),Tr=new d,Er=new oe,ei=new a,ti=[],ni=[],ri=new Float32Array(16),ii=new Float32Array(9),ai=new Float32Array(4);function oi(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ti[i];if(a===void 0&&(a=new Float32Array(i),ti[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function si(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ci(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function li(e,t){let n=ni[t];n===void 0&&(n=new Int32Array(t),ni[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ui(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function di(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(si(n,t))return;e.uniform2fv(this.addr,t),ci(n,t)}}function fi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(si(n,t))return;e.uniform3fv(this.addr,t),ci(n,t)}}function pi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(si(n,t))return;e.uniform4fv(this.addr,t),ci(n,t)}}function mi(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(si(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ci(n,t)}else{if(si(n,r))return;ai.set(r),e.uniformMatrix2fv(this.addr,!1,ai),ci(n,r)}}function hi(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(si(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ci(n,t)}else{if(si(n,r))return;ii.set(r),e.uniformMatrix3fv(this.addr,!1,ii),ci(n,r)}}function gi(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(si(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ci(n,t)}else{if(si(n,r))return;ri.set(r),e.uniformMatrix4fv(this.addr,!1,ri),ci(n,r)}}function _i(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function vi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(si(n,t))return;e.uniform2iv(this.addr,t),ci(n,t)}}function yi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(si(n,t))return;e.uniform3iv(this.addr,t),ci(n,t)}}function bi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(si(n,t))return;e.uniform4iv(this.addr,t),ci(n,t)}}function xi(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Si(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(si(n,t))return;e.uniform2uiv(this.addr,t),ci(n,t)}}function Ci(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(si(n,t))return;e.uniform3uiv(this.addr,t),ci(n,t)}}function wi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(si(n,t))return;e.uniform4uiv(this.addr,t),ci(n,t)}}function Ti(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Ei(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?Ti(Cr):Sr,n.setTexture2D(t||a,i)}function ea(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Er,i)}function ta(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?Ti(wr):ei,n.setTextureCube(t||a,i)}function na(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Tr,i)}function ra(e){switch(e){case 5126:return ui;case 35664:return di;case 35665:return fi;case 35666:return pi;case 35674:return mi;case 35675:return hi;case 35676:return gi;case 5124:case 35670:return _i;case 35667:case 35671:return vi;case 35668:case 35672:return yi;case 35669:case 35673:return bi;case 5125:return xi;case 36294:return Si;case 36295:return Ci;case 36296:return wi;case 35678:case 36198:case 36298:case 36306:case 35682:return Ei;case 35679:case 36299:case 36307:return ea;case 35680:case 36300:case 36308:case 36293:return ta;case 36289:case 36303:case 36311:case 36292:return na}}function ia(e,t){e.uniform1fv(this.addr,t)}function aa(e,t){let n=oi(t,this.size,2);e.uniform2fv(this.addr,n)}function oa(e,t){let n=oi(t,this.size,3);e.uniform3fv(this.addr,n)}function sa(e,t){let n=oi(t,this.size,4);e.uniform4fv(this.addr,n)}function ca(e,t){let n=oi(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function la(e,t){let n=oi(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ua(e,t){let n=oi(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function da(e,t){e.uniform1iv(this.addr,t)}function fa(e,t){e.uniform2iv(this.addr,t)}function pa(e,t){e.uniform3iv(this.addr,t)}function ma(e,t){e.uniform4iv(this.addr,t)}function ha(e,t){e.uniform1uiv(this.addr,t)}function ga(e,t){e.uniform2uiv(this.addr,t)}function _a(e,t){e.uniform3uiv(this.addr,t)}function va(e,t){e.uniform4uiv(this.addr,t)}function ya(e,t,n){let r=this.cache,i=t.length,a=li(n,i),o;si(r,a)||(e.uniform1iv(this.addr,a),ci(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?Ti(Cr):Sr;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ba(e,t,n){let r=this.cache,i=t.length,a=li(n,i);si(r,a)||(e.uniform1iv(this.addr,a),ci(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Er,a[e])}function xa(e,t,n){let r=this.cache,i=t.length,a=li(n,i),o;si(r,a)||(e.uniform1iv(this.addr,a),ci(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?Ti(wr):ei;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Sa(e,t,n){let r=this.cache,i=t.length,a=li(n,i);si(r,a)||(e.uniform1iv(this.addr,a),ci(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Tr,a[e])}function Ca(e){switch(e){case 5126:return ia;case 35664:return aa;case 35665:return oa;case 35666:return sa;case 35674:return ca;case 35675:return la;case 35676:return ua;case 5124:case 35670:return da;case 35667:case 35671:return fa;case 35668:case 35672:return pa;case 35669:case 35673:return ma;case 5125:return ha;case 36294:return ga;case 36295:return _a;case 36296:return va;case 35678:case 36198:case 36298:case 36306:case 35682:return ya;case 35679:case 36299:case 36307:return ba;case 35680:case 36300:case 36308:case 36293:return xa;case 36289:case 36303:case 36311:case 36292:return Sa}}var wa=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ra(t.type)}},Ta=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ca(t.type)}},Ea=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},eo=/(\w+)(\])?(\[|\.)?/g;function to(e,t){e.seq.push(t),e.map[t.id]=t}function no(e,t,n){let r=e.name,i=r.length;for(eo.lastIndex=0;;){let a=eo.exec(r),o=eo.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){to(n,l===void 0?new wa(s,e,t):new Ta(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Ea(s),to(n,e)),n=e}}}var ro=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);no(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function io(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ao=37297,oo=0;function so(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var co=new U;function lo(e){Tt._getMatrix(co,Tt.workingColorSpace,e);let t=`mat3( ${co.elements.map(e=>e.toFixed(4))} )`;switch(Tt.getTransfer(e)){case _t:return[t,`LinearTransferOETF`];case le:return[t,`sRGBTransferOETF`];default:return g(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function uo(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+so(e.getShaderSource(t),r)}return i}var fo={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},po=new H;function mo(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function ho(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function go(e){return e!==``}function _o(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function vo(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yo=/^[ \t]*#include +<([\w\d./]+)>/gm;function bo(e){return e.replace(yo,xo)}function xo(e,t){let n=W[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return bo(n)}var So=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Co(e){return e.replace(So,wo)}function wo(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function To(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Eo={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},es={302:`ENVMAP_MODE_REFRACTION`},ts={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ns(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return Eo[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:es[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:ts[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(go).join(`
`),p=mo(a),m=i.createProgram(),h,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(go).join(`
`)).length>0&&(h+=`
`),(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(go).join(`
`)).length>0&&(_+=`
`)):(h=[To(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(go).join(`
`),_=[To(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:W.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=fo[t];return n===void 0?(g(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,W.colorspace_pars_fragment,function(e,t){let n=lo(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Tt.getLuminanceCoefficients(po),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${po.x.toFixed(4)}, ${po.y.toFixed(4)}, ${po.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(go).join(`
`)),o=bo(o),o=_o(o,n),o=vo(o,n),s=bo(s),s=_o(s,n),s=vo(s,n),o=Co(o),s=Co(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+h+o,b=v+_+s,x=io(i,i.VERTEX_SHADER,y),S=io(i,i.FRAGMENT_SHADER,b);i.attachShader(m,x),i.attachShader(m,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,x,S);else{let e=uo(i,x,`vertex`),n=uo(i,S,`fragment`);P(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):g(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new ro(i,m),T=ho(i,m)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(m,ao)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=oo++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=S,this}var rs=0,is=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new as(e),t.set(e,n)),n}},as=class{constructor(e){this.id=rs++,this.code=e,this.usedTimes=0}};function os(e,t,n,r,i,a){let o=new yt,s=new is,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var _;let v=u.fog,y=m.geometry,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,x=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,S=t.get(i.envMap||b,x),C=f[i.type],w=r.precision;i.precision!==null&&(w=r.getMaxPrecision(i.precision))!==i.precision&&g(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,w,`instead.`);let T=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,E=T===void 0?0:T.length,D=0,O,k,A,j;if(y.morphAttributes.position!==void 0&&(D=1),y.morphAttributes.normal!==void 0&&(D=2),y.morphAttributes.color!==void 0&&(D=3),C){let e=yn[C];O=e.vertexShader,k=e.fragmentShader}else{O=i.vertexShader,k=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),A=e.id,j=t.id}let M=e.getRenderTarget(),N=e.state.buffers.depth.getReversed(),P=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,te=!!i.map,F=!!i.matcap,I=!!S,L=I&&S.isPMREMTexture===!0,R=!!i.aoMap,ne=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,z=!!i.normalMap,ie=!!i.displacementMap,ae=!!i.emissiveMap,oe=!!i.metalnessMap,se=!!i.roughnessMap,ce=i.anisotropy>0,le=i.clearcoat>0,ue=i.diffuseRoughness>0,de=i.dispersion>0,fe=i.retroreflectivity>0,pe=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=ce&&!!i.anisotropyMap,_e=le&&!!i.clearcoatMap,ve=le&&!!i.clearcoatNormalMap,ye=le&&!!i.clearcoatRoughnessMap,be=ue&&!!i.diffuseRoughnessMap,xe=pe&&!!i.iridescenceMap,Se=pe&&!!i.iridescenceThicknessMap,Ce=me&&!!i.sheenColorMap,we=me&&!!i.sheenRoughnessMap,Te=!!i.specularMap,Ee=!!i.specularColorMap,et=!!i.specularIntensityMap,tt=he&&!!i.transmissionMap,nt=he&&!!i.thicknessMap,rt=!!i.gradientMap,it=!!i.alphaMap,at=i.alphaTest>0,ot=!!i.alphaHash,st=!!i.extensions,ct=0;i.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(ct=e.toneMapping);let lt=L?S.isCompressedCubeTexture?S.image[0].mipmaps:S.mipmaps:null,ut={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:O,fragmentShader:k,defines:i.defines,customVertexShaderID:A,customFragmentShaderID:j,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:w,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:P,instancingColor:P&&m.instanceColor!==null,instancingMorph:P&&m.morphTexture!==null,outputColorSpace:M===null?e.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Tt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:F,envMap:I,envMapMode:I&&S.mapping,envMapPMREM:L,envMapMaxLod:L?lt.length-1:null,envMapSize:L?lt[0].width:null,aoMap:R,lightMap:ne,bumpMap:re,normalMap:z,displacementMap:ie,emissiveMap:ae,normalMapObjectSpace:z&&i.normalMapType===1,normalMapTangentSpace:z&&i.normalMapType===0,packedNormalMap:z&&i.normalMapType===0&&((_=i.normalMap.format)===1030||_===37490||_===36285),metalnessMap:oe,roughnessMap:se,anisotropy:ce,anisotropyMap:ge,clearcoat:le,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,diffuseRoughness:ue,diffuseRoughnessMap:be,dispersion:de,retroreflection:fe,iridescence:pe,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:me,sheenColorMap:Ce,sheenRoughnessMap:we,specularMap:Te,specularColorMap:Ee,specularIntensityMap:et,transmission:he,transmissionMap:tt,thicknessMap:nt,gradientMap:rt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:it,alphaTest:at,alphaHash:ot,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:R&&p(i.aoMap.channel),lightMapUv:ne&&p(i.lightMap.channel),bumpMapUv:re&&p(i.bumpMap.channel),normalMapUv:z&&p(i.normalMap.channel),displacementMapUv:ie&&p(i.displacementMap.channel),emissiveMapUv:ae&&p(i.emissiveMap.channel),metalnessMapUv:oe&&p(i.metalnessMap.channel),roughnessMapUv:se&&p(i.roughnessMap.channel),anisotropyMapUv:ge&&p(i.anisotropyMap.channel),clearcoatMapUv:_e&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ve&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:we&&p(i.sheenRoughnessMap.channel),specularMapUv:Te&&p(i.specularMap.channel),specularColorMapUv:Ee&&p(i.specularColorMap.channel),specularIntensityMapUv:et&&p(i.specularIntensityMap.channel),transmissionMapUv:tt&&p(i.transmissionMap.channel),thicknessMapUv:nt&&p(i.thicknessMap.channel),alphaMapUv:it&&p(i.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(z||ce),vertexNormals:!!y.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!y.attributes.uv&&(te||it),fog:!!v,useFog:i.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||y.attributes.normal===void 0&&z===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:N,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ct,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&Tt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ae&&i.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:st&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(st&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=yn[t];n=ft.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new ns(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function ss(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function cs(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ls(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function us(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||cs),r.length>1&&r.sort(t||ls),i.length>1&&i.sort(t||ls)}}}function ds(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new us,e.set(t,[i])):n>=r.length?(i=new us,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function fs(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new _e};break;case`SpotLight`:n={position:new H,direction:new H,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new _e,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new _e,groundColor:new _e};break;case`RectAreaLight`:n={color:new _e,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function ps(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ms=0;function hs(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function gs(e){let t=new fs,n=ps(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new H,a=new be,o=new be;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(hs);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=ms++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function _s(e){let t=new gs(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function vs(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new _s(e),t.set(n,[a])):r>=i.length?(a=new _s(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var ys=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bs=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,xs=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Ss=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Cs=new be,ws=new H,Ts=new H;function Es(t,n,r){let a=new i,c=new Et,l=new Et,u=new ye,d=new s,f=new nn,p={},m=r.maxTextureSize,h={0:1,1:0,2:2},v=new _({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:ys,fragmentShader:bs}),y=v.clone();y.defines.HORIZONTAL_PASS=1;let b=new St;b.setAttribute(`position`,new dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new an(b,v),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let C=this.type;this.render=function(n,r,i){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||n.length===0)return;this.type===2&&(g(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let s=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let h=C!==this.type;h&&r.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let s=0,d=n.length;s<d;s++){let d=n[s],f=d.shadow;if(f===void 0){g(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;c.copy(f.mapSize);let _=f.getFrameExtents();c.multiply(_),l.copy(f.mapSize),(c.x>m||c.y>m)&&(c.x>m&&(l.x=Math.floor(m/_.x),c.x=l.x*_.x,f.mapSize.x=l.x),c.y>m&&(l.y=Math.floor(m/_.y),c.y=l.y*_.y,f.mapSize.y=l.y));let v=t.state.buffers.depth.getReversed();if(f.camera._reversedDepth=v,f.map===null||h===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(d.isPointLight){g(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new o(c.x,c.y,{format:N,type:fe,minFilter:B,magFilter:B,generateMipmaps:!1}),f.map.texture.name=d.name+`.shadowMap`,f.map.depthTexture=new e(c.x,c.y,ne),f.map.depthTexture.name=d.name+`.shadowMapDepth`,f.map.depthTexture.format=M,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=ut,f.map.depthTexture.magFilter=ut}else d.isPointLight?(f.map=new cn(c.x),f.map.depthTexture=new z(c.x,mt)):(f.map=new o(c.x,c.y),f.map.depthTexture=new e(c.x,c.y,mt)),f.map.depthTexture.name=d.name+`.shadowMap`,f.map.depthTexture.format=M,this.type===1?(f.map.depthTexture.compareFunction=v?518:515,f.map.depthTexture.minFilter=B,f.map.depthTexture.magFilter=B):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=ut,f.map.depthTexture.magFilter=ut);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==c.x||f.map.height!==c.y)&&f.map.setSize(c.x,c.y);let y=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();d.isPointLight!==!0&&f.updateMatrices(d,i);let b=f.camera.layers.mask&0xfffffffe?f.camera.layers:i.layers;for(let e=0;e<y;e++){let n=f.getCamera(e);if(d.isPointLight){let t=f.camera,n=f.matrix,r=d.distance||t.far;r!==t.far&&(t.far=r,t.updateProjectionMatrix()),ws.setFromMatrixPosition(d.matrixWorld),t.position.copy(ws),Ts.copy(t.position),Ts.add(xs[e]),t.up.copy(Ss[e]),t.lookAt(Ts),t.updateMatrixWorld(),n.makeTranslation(-ws.x,-ws.y,-ws.z),Cs.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),f._frustum.setFromProjectionMatrix(Cs,t.coordinateSystem,t.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)t.setRenderTarget(f.map,e),t.clear();else{e===0&&(t.setRenderTarget(f.map),t.clear());let n=f.getViewport(e);u.set(l.x*n.x,l.y*n.y,l.x*n.z,l.y*n.w),p.viewport(u)}a=f.getFrustum(e),E(r,i,n,d,b,this.type)}f.isPointLightShadow!==!0&&this.type===3&&w(f,i),f.needsUpdate=!1}C=this.type,S.needsUpdate=!1,t.setRenderTarget(s,d,f)};function w(e,r){let i=n.update(x);v.defines.VSM_SAMPLES!==e.blurSamples&&(v.defines.VSM_SAMPLES=e.blurSamples,y.defines.VSM_SAMPLES=e.blurSamples,v.needsUpdate=!0,y.needsUpdate=!0),e.mapPass===null?e.mapPass=new o(c.x,c.y,{format:N,type:fe}):(e.mapPass.width!==e.map.width||e.mapPass.height!==e.map.height)&&e.mapPass.setSize(e.map.width,e.map.height),v.uniforms.shadow_pass.value=e.map.depthTexture,v.uniforms.resolution.value.set(e.map.width,e.map.height),v.uniforms.radius.value=e.radius,t.setRenderTarget(e.mapPass),t.clear(),t.renderBufferDirect(r,null,i,v,x,null),y.uniforms.shadow_pass.value=e.mapPass.texture,y.uniforms.resolution.value.set(e.map.width,e.map.height),y.uniforms.radius.value=e.radius,t.setRenderTarget(e.map),t.clear(),t.renderBufferDirect(r,null,i,y,x,null)}function T(e,n,r,i){let a=null,o=r.isPointLight===!0?e.customDistanceMaterial:e.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?f:d,t.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=p[e];r===void 0&&(r={},p[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?h[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let e=t.properties.get(a);e.light=r}return a}function E(e,r,i,o,s,c){if(e.visible===!1)return;if(e.layers.test(s)&&(e.isMesh||e.isLine||e.isPoints)&&(e.castShadow||e.receiveShadow&&c===3)&&(!e.frustumCulled||e.intersectsFrustum(a))){e.modelViewMatrix.multiplyMatrices(i.matrixWorldInverse,e.matrixWorld);let a=n.update(e),s=e.material;if(Array.isArray(s)){let n=a.groups;for(let l=0,u=n.length;l<u;l++){let u=n[l],d=s[u.materialIndex];if(d&&d.visible){let n=T(e,d,o,c);e.onBeforeShadow(t,e,r,i,a,n,u),t.renderBufferDirect(i,null,a,n,e,u),e.onAfterShadow(t,e,r,i,a,n,u)}}}else if(s.visible){let n=T(e,s,o,c);e.onBeforeShadow(t,e,r,i,a,n,null),t.renderBufferDirect(i,null,a,n,e,null),e.onAfterShadow(t,e,r,i,a,n,null)}}let l=e.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,i,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in p){let n=p[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ec(e,t){let n=new function(){let t=!1,n=new ye,r=null,i=new ye(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?z(e.DEPTH_TEST):ie(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=y[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?z(e.STENCIL_TEST):ie(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,b=null,x=null,S=new _e(0,0,0),C=0,w=!1,T=null,E=null,D=null,O=null,k=null,A=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,M=0,N=e.getParameter(e.VERSION);N.indexOf(`WebGL`)===-1?N.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),j=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(N)[1]),j=M>=1);let ee=null,te={},F=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),L=new ye().fromArray(F),R=new ye().fromArray(I);function ne(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let re={};re[e.TEXTURE_2D]=ne(e.TEXTURE_2D,e.TEXTURE_2D,1),re[e.TEXTURE_CUBE_MAP]=ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[e.TEXTURE_2D_ARRAY]=ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),re[e.TEXTURE_3D]=ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),z(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),z(e.CULL_FACE),se(0);function z(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ie(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ae={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ae[103]=e.MIN,ae[104]=e.MAX;let oe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ie(e.BLEND),p=!1);else if(p===!1&&(z(e.BLEND),p=!0),t!==5){if(t!==m||u!==w){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:P(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:P(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:P(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:P(`WebGLState: Invalid blending: `,t)}g=null,_=null,b=null,x=null,S.set(0,0,0),C=0,m=t,w=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ae[n],ae[a]),h=n,v=a),(r!==g||i!==_||o!==b||s!==x)&&(e.blendFuncSeparate(oe[r],oe[i],oe[o],oe[s]),g=r,_=i,b=o,x=s),(c.equals(S)===!1||l!==C)&&(e.blendColor(c.r,c.g,c.b,l),S.copy(c),C=l),m=t,w=!1}function ce(t){T!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),T=t)}function le(t){t===0?ie(e.CULL_FACE):(z(e.CULL_FACE),t!==E&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),E=t}function ue(t,n,i){t?(z(e.POLYGON_OFFSET_FILL),(O!==n||k!==i)&&(O=n,k=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ie(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:z,disable:ie,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?ie(e.CULL_FACE):z(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?z(e.SAMPLE_ALPHA_TO_COVERAGE):ie(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==D&&(j&&e.lineWidth(t),D=t)},setPolygonOffset:ue,setScissorTest:function(t){t?z(e.SCISSOR_TEST):ie(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+A-1),ee!==t&&(e.activeTexture(t),ee=t)},bindTexture:function(t,n,r){r===void 0&&(r=ee===null?e.TEXTURE0+A-1:ee);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(ee!==r&&(e.activeTexture(r),ee=r),e.bindTexture(t,n||re[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[ee];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){P(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){P(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){P(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){P(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){P(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){P(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){P(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){P(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){P(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){P(`WebGLState:`,e)}},scissor:function(t){L.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),L.copy(t))},viewport:function(t){R.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),R.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},ee=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,b=null,x=null,S=new _e(0,0,0),C=0,w=!1,T=null,E=null,D=null,O=null,k=null,L.set(0,0,e.canvas.width,e.canvas.height),R.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function tc(e,t,i,a,o,s,c){let u=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,d=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Et,p=new WeakMap,m=new Set,_,v=new WeakMap,y=new Set,x=new FinalizationRegistry(e=>y.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):l(`canvas`)}function w(e,t,n){let r=1,i=we(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=C(n,a));let o=t?C(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),g(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&g(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function E(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];g(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||g(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?_t:Tt.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,g(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function j(e){let t=new WeakRef(e);a.get(e).__ref=t,y.add(t),x.register(e,t,t)}function M(e){let t=a.get(e).__ref;t!==void 0&&(y.delete(t),x.unregister(t))}function N(e){F(e.target)}function te(e){I(e.target)}function F(e){e.removeEventListener(`dispose`,N),M(e),L(e),e.isVideoTexture&&p.delete(e),e.isHTMLTexture&&m.delete(e)}function I(e){e.removeEventListener(`dispose`,te),M(e),ne(e)}function L(e){let t=a.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=v.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&R(e),Object.keys(r).length===0&&v.delete(n)}a.remove(e)}function R(t){let n=a.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=v.get(r);delete i[n.__cacheKey],c.memory.textures--}function ne(t){let n=a.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&F(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=a.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),c.memory.textures--),a.remove(i[t])}a.remove(t)}let re=0;function z(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ie(t,n){let r=a.get(t);if(t.isVideoTexture&&function(e){let t=c.render.frame;p.get(e)!==t&&(p.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)g(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)g(`WebGLRenderer: Texture marked for update but image is incomplete`);else{pe(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function ae(t,n){let r=a.get(t);t.version>0&&r.__version!==t.version?me(r,t,n):i.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let oe={[h]:e.REPEAT,[et]:e.CLAMP_TO_EDGE,[ee]:e.MIRRORED_REPEAT},se={[ut]:e.NEAREST,[ot]:e.NEAREST_MIPMAP_NEAREST,[r]:e.NEAREST_MIPMAP_LINEAR,[B]:e.LINEAR,[Ce]:e.LINEAR_MIPMAP_NEAREST,[wt]:e.LINEAR_MIPMAP_LINEAR},ce={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function le(n,r){let i=r.magFilter,s=r.minFilter;if(r.type===1015&&r.format!==1026&&r.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((i!==1003||s!==1003&&s!==1004)&&b(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),i=ut,s=s!==1003&&s!==1006&&r.mipmaps.length>0?ot:ut),e.texParameteri(n,e.TEXTURE_WRAP_S,oe[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,oe[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,oe[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,se[i]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,se[s]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ce[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||a.get(r).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,o.getMaxAnisotropy())),a.get(r).__currentAnisotropy=r.anisotropy}}}function ue(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,N),j(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=z(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},c.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&R(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function de(e,t,n){return Math.floor(Math.floor(e/n)/t)}function fe(t,n,r,a){let o=t.updateRanges;if(o.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,a,n.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],r=o[e],i=t.start+t.count,a=de(r.start,n.width,4),c=de(t.start,n.width,4);r.start<=i+1&&a===c&&de(r.start+r.count-1,n.width,4)===a?t.count=Math.max(t.count,r.start+r.count-t.start):(++s,o[s]=r)}o.length=s+1;let c=i.getParameter(e.UNPACK_ROW_LENGTH),l=i.getParameter(e.UNPACK_SKIP_PIXELS),u=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%n.width,d=Math.floor(c/n.width),f=l;i.pixelStorei(e.UNPACK_SKIP_PIXELS,u),i.pixelStorei(e.UNPACK_SKIP_ROWS,d),i.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,r,a,n.data)}t.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,c),i.pixelStorei(e.UNPACK_SKIP_PIXELS,l),i.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function pe(t,r,c){let l=e.TEXTURE_2D;(r.isDataArrayTexture||r.isCompressedArrayTexture)&&(l=e.TEXTURE_2D_ARRAY),r.isData3DTexture&&(l=e.TEXTURE_3D);let u=ue(t,r),d=r.source;i.bindTexture(l,t.__webglTexture,e.TEXTURE0+c);let f=a.get(d);if(d.version!==f.__version||u===!0){if(i.activeTexture(e.TEXTURE0+c),!(typeof ImageBitmap<`u`&&r.image instanceof ImageBitmap)){let t=Tt.getPrimaries(Tt.workingColorSpace),n=r.colorSpace===``?null:Tt.getPrimaries(r.colorSpace),a=r.colorSpace===``||t===n?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}i.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment);let a=w(r.image,!1,o.maxTextureSize);a=Se(r,a);let p=s.convert(r.format,r.colorSpace),h=s.convert(r.type),_=O(r.internalFormat,p,h,r.normalized,r.colorSpace,r.isVideoTexture);le(l,r);let v,y=r.mipmaps,b=r.isVideoTexture!==!0,x=f.__version===void 0||u===!0,S=d.dataReady,C=A(r,a);if(r.isDepthTexture)_=k(r.format===st,r.type),x&&(b?i.texStorage2D(e.TEXTURE_2D,1,_,a.width,a.height):i.texImage2D(e.TEXTURE_2D,0,_,a.width,a.height,0,p,h,null));else if(r.isDataTexture){if(y.length>0){b&&x&&i.texStorage2D(e.TEXTURE_2D,C,_,y[0].width,y[0].height);for(let t=0,n=y.length;t<n;t++)v=y[t],b?S&&i.texSubImage2D(e.TEXTURE_2D,t,0,0,v.width,v.height,p,h,v.data):i.texImage2D(e.TEXTURE_2D,t,_,v.width,v.height,0,p,h,v.data);r.generateMipmaps=!1}else b?(x&&i.texStorage2D(e.TEXTURE_2D,C,_,a.width,a.height),S&&fe(r,a,p,h)):i.texImage2D(e.TEXTURE_2D,0,_,a.width,a.height,0,p,h,a.data)}else if(r.isCompressedTexture){if(r.isCompressedArrayTexture){b&&x&&i.texStorage3D(e.TEXTURE_2D_ARRAY,C,_,y[0].width,y[0].height,a.depth);for(let t=0,o=y.length;t<o;t++)if(v=y[t],r.format!==1023){if(p!==null){if(b){if(S){if(r.layerUpdates.size>0){let a=n(v.width,v.height,r.format,r.type);for(let n of r.layerUpdates){let r=v.data.subarray(n*a/v.data.BYTES_PER_ELEMENT,(n+1)*a/v.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,n,v.width,v.height,1,p,r)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,v.width,v.height,a.depth,p,v.data)}}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,_,v.width,v.height,a.depth,0,v.data,0,0)}else g(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else b?S&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,v.width,v.height,a.depth,p,h,v.data):i.texImage3D(e.TEXTURE_2D_ARRAY,t,_,v.width,v.height,a.depth,0,p,h,v.data);r.layerUpdates.size>0&&r.clearLayerUpdates()}else{b&&x&&i.texStorage2D(e.TEXTURE_2D,C,_,y[0].width,y[0].height);for(let t=0,n=y.length;t<n;t++)v=y[t],r.format===1023?b?S&&i.texSubImage2D(e.TEXTURE_2D,t,0,0,v.width,v.height,p,h,v.data):i.texImage2D(e.TEXTURE_2D,t,_,v.width,v.height,0,p,h,v.data):p===null?g(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):b?S&&i.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,v.width,v.height,p,v.data):i.compressedTexImage2D(e.TEXTURE_2D,t,_,v.width,v.height,0,v.data)}}else if(r.isDataArrayTexture){if(b){if(x&&i.texStorage3D(e.TEXTURE_2D_ARRAY,C,_,a.width,a.height,a.depth),S){if(r.layerUpdates.size>0){let t=n(a.width,a.height,r.format,r.type);for(let n of r.layerUpdates){let r=a.data.subarray(n*t/a.data.BYTES_PER_ELEMENT,(n+1)*t/a.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,n,a.width,a.height,1,p,h,r)}r.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,a.width,a.height,a.depth,p,h,a.data)}}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,_,a.width,a.height,a.depth,0,p,h,a.data)}else if(r.isData3DTexture)b?(x&&i.texStorage3D(e.TEXTURE_3D,C,_,a.width,a.height,a.depth),S&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,a.width,a.height,a.depth,p,h,a.data)):i.texImage3D(e.TEXTURE_3D,0,_,a.width,a.height,a.depth,0,p,h,a.data);else if(r.isFramebufferTexture){if(x){if(b)i.texStorage2D(e.TEXTURE_2D,C,_,a.width,a.height);else{let t=a.width,n=a.height;for(let r=0;r<C;r++)i.texImage2D(e.TEXTURE_2D,r,_,t,n,0,p,h,null),t>>=1,n>>=1}}}else if(r.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let n=e.canvas,o;if(n.getAttribute(`content`)!==`drawable`&&n.setAttribute(`content`,`drawable`),a.hasAttribute(`drawable`)||a.setAttribute(`drawable`,``),a.parentNode!==n){n.appendChild(a),m.add(r),n.onpaint=e=>{let t=e.changedElements;for(let e of m)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}try{o=n.getElementImageDefaultSize(a)}catch(e){if(e.name!==`InvalidStateError`)throw e;n.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(x||t.__width!==s||t.__height!==c)&&(i.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,a,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(y.length>0){if(b&&x){let t=we(y[0]);i.texStorage2D(e.TEXTURE_2D,C,_,t.width,t.height)}for(let t=0,n=y.length;t<n;t++)v=y[t],b?S&&i.texSubImage2D(e.TEXTURE_2D,t,0,0,p,h,v):i.texImage2D(e.TEXTURE_2D,t,_,p,h,v);r.generateMipmaps=!1}else if(b){if(x){let t=we(a);i.texStorage2D(e.TEXTURE_2D,C,_,t.width,t.height)}S&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,p,h,a)}else i.texImage2D(e.TEXTURE_2D,0,_,p,h,a);T(r)&&r.mipmapsAutoUpdate===!0&&E(l),f.__version=d.version,r.onUpdate&&r.onUpdate(r)}t.__version=r.version}function me(t,n,r){if(n.image.length!==6)return;let c=ue(t,n),l=n.source;i.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let u=a.get(l);if(l.version!==u.__version||c===!0){i.activeTexture(e.TEXTURE0+r);let t=Tt.getPrimaries(Tt.workingColorSpace),a=n.colorSpace===``?null:Tt.getPrimaries(n.colorSpace),d=n.colorSpace===``||t===a?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=n.isCompressedTexture||n.image[0].isCompressedTexture,p=n.image[0]&&n.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=w(n.image[e],!0,o.maxCubemapSize):m[e]=p?n.image[e].image:n.image[e],m[e]=Se(n,m[e]);let h=m[0],_=s.convert(n.format,n.colorSpace),v=s.convert(n.type),y=O(n.internalFormat,_,v,n.normalized,n.colorSpace),b=n.isVideoTexture!==!0,x=u.__version===void 0||c===!0,S=l.dataReady,C=A(n,h),D;if(le(e.TEXTURE_CUBE_MAP,n),n.isDepthTexture){if(y=k(n.format===st,n.type),x){if(b)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,h.width,h.height);else for(let t=0;t<6;t++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h.width,h.height,0,_,v,null)}}else if(f){b&&x&&i.texStorage2D(e.TEXTURE_CUBE_MAP,C,y,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];n.format===1023?b?S&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,_,v,a.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,a.width,a.height,0,_,v,a.data):_===null?g(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?S&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,_,a.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,a.width,a.height,0,a.data)}}}else{if(D=n.mipmaps,b&&x){D.length>0&&C++;let t=we(m[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,C,y,t.width,t.height)}for(let t=0;t<6;t++)if(p){b?S&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,_,v,m[t].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,m[t].width,m[t].height,0,_,v,m[t].data);for(let n=0;n<D.length;n++){let r=D[n].image[t].image;b?S&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,_,v,r.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,y,r.width,r.height,0,_,v,r.data)}}else{b?S&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,m[t]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,m[t]);for(let n=0;n<D.length;n++){let r=D[n];b?S&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,_,v,r.image[t]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,y,_,v,r.image[t])}}}T(n)&&n.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),u.__version=l.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function he(t,n,r,o,c,l){let d=s.convert(r.format,r.colorSpace),f=s.convert(r.type),p=O(r.internalFormat,d,f,r.normalized,r.colorSpace),m=a.get(n),h=a.get(r);if(h.__renderTarget=n,!m.__hasExternalTextures){let t=Math.max(1,n.width>>l),r=Math.max(1,n.height>>l);c===e.TEXTURE_3D||c===e.TEXTURE_2D_ARRAY?i.texImage3D(c,l,p,t,r,n.depth,0,d,f,null):i.texImage2D(c,l,p,t,r,0,d,f,null)}i.bindFramebuffer(e.FRAMEBUFFER,t),xe(n)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,c,h.__webglTexture,0,be(n)):(c===e.TEXTURE_2D||c>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,c,h.__webglTexture,l),i.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xe(n)?u.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=s.convert(a.format,a.colorSpace),c=s.convert(a.type),l=O(a.internalFormat,o,c,a.normalized,a.colorSpace);xe(n)?u.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),l,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),l,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,l,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,n,r){let o=n.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=a.get(n.depthTexture);s.__renderTarget=n;let c=o?n.depthTexture.image[0]:n.depthTexture.image;s.__webglTexture&&c.width===n.width&&c.height===n.height||(c.width=n.width,c.height=n.height,n.depthTexture.needsUpdate=!0),o?ae(n.depthTexture,0):ie(n.depthTexture,0);let l=s.__webglTexture,d=be(n),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,p=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)xe(n)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,l,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,l,0);else if(n.depthTexture.format===1027)xe(n)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,l,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(t){let n=a.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)_e(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(n.__webglFramebuffer[0],t,0):_e(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(i.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),ge(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}i.bindFramebuffer(e.FRAMEBUFFER,null)}let ye=[];function be(e){return Math.min(o.maxSamples,e.samples)}function xe(e){let n=a.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Tt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&g(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):P(`WebGLTextures: Unsupported texture color space:`,n)),t}function we(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(f.width=e.naturalWidth||e.width,f.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(f.width=e.displayWidth,f.height=e.displayHeight):(f.width=e.width,f.height=e.height),f}this.allocateTextureUnit=function(){let e=re;return e>=o.maxTextures&&g(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+o.maxTextures),re+=1,e},this.resetTextureUnits=function(){re=0},this.getTextureUnits=function(){return re},this.setTextureUnits=function(e){re=e},this.setTexture2D=ie,this.setTexture2DArray=function(t,n){let r=a.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?pe(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),i.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=a.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?pe(r,t,n):i.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=ae,this.rebindTextures=function(t,n,r){let i=a.get(t);n!==void 0&&he(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&ve(t)},this.setupRenderTarget=function(t){let n=t.texture,r=a.get(t),o=a.get(n);t.addEventListener(`dispose`,te),j(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=n.version,c.memory.textures++),u){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=a.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),c.memory.textures++)}if(t.samples>0&&xe(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let i=l[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let a=s.convert(i.format,i.colorSpace),o=s.convert(i.type),c=O(i.internalFormat,a,o,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),u=be(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(r.__webglDepthRenderbuffer,t,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){i.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),le(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)he(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else he(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);T(n)?E(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),i.unbindTexture()}else if(d){for(let n=0,o=l.length;n<o;n++){let o=l[n],s=a.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(c,s.__webglTexture),le(c,o),he(r.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+n,c,0),T(o)&&E(c)}i.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(a,o.__webglTexture),le(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)he(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else he(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);T(n)?E(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),i.unbindTexture()}t.depthBuffer&&ve(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(T(r)&&r.mipmapsAutoUpdate===!0){let t=D(e),n=a.get(r).__webglTexture;i.bindTexture(t,n),E(t),i.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(xe(t)===!1){let n=t.textures,r=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=a.get(t),u=n.length>1;if(u)for(let t=0;t<n.length;t++)i.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let i=0;i<n.length;i++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[i]);let t=a.get(n[i]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,o,0,0,r,o,s,e.NEAREST),d===!0&&(ye.length=0,ye.push(e.COLOR_ATTACHMENT0+i),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ye.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<n.length;t++){i.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let r=a.get(n[t]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&d){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=xe,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?I(t):F(t))}y.clear(),m.clear()}}function nc(e,t){return{convert:function(n,r=``){let i,a=Tt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var rc=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ic=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ac=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new te(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _({vertexShader:rc,fragmentShader:ic,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new an(new re(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oc=class extends O{constructor(t,n){super();let r=this,i=null,a=1,s=null,c=`local-floor`,l=1,u=null,d=null,f=null,p=null,m=null,h=null,_=typeof XRWebGLBinding<`u`,v=new ac,y={},b=n.getContextAttributes(),S=null,C=null,T=[],E=[],D=new Et,O=null,k=null,A=new x;A.viewport=new ye;let j=new x;j.viewport=new ye;let N=[A,j],P=new it,ee=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=T[e];return t===void 0&&(t=new tn,T[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=T[e];return t===void 0&&(t=new tn,T[e]=t),t.getGripSpace()},this.getHand=function(e){let t=T[e];return t===void 0&&(t=new tn,T[e]=t),t.getHandSpace()};function I(e){let t=E.indexOf(e.inputSource);if(t===-1)return;let n=T[t];n!==void 0&&(n.update(e.inputSource,e.frame,u||s),n.dispatchEvent({type:e.type,data:e.inputSource}))}function L(){i.removeEventListener(`select`,I),i.removeEventListener(`selectstart`,I),i.removeEventListener(`selectend`,I),i.removeEventListener(`squeeze`,I),i.removeEventListener(`squeezestart`,I),i.removeEventListener(`squeezeend`,I),i.removeEventListener(`end`,L),i.removeEventListener(`inputsourceschange`,R);for(let e=0;e<T.length;e++){let t=E[e];t!==null&&(E[e]=null,T[e].disconnect(t))}ee=null,F=null,v.reset();for(let e in y)delete y[e];if(t.setRenderTarget(S),m=null,p=null,f=null,i=null,C=null,ie.stop(),r.isPresenting=!1,t.setPixelRatio(O),t.setSize(D.width,D.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}r.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){a=e,r.isPresenting===!0&&g(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){c=e,r.isPresenting===!0&&g(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return u||s},this.setReferenceSpace=function(e){u=e},this.getBaseLayer=function(){return p===null?m:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(i,n)),f},this.getFrame=function(){return h},this.getSession=function(){return i},this.setSession=async function(d){if((i=d)!==null){if(S=t.getRenderTarget(),i.addEventListener(`select`,I),i.addEventListener(`selectstart`,I),i.addEventListener(`selectend`,I),i.addEventListener(`squeeze`,I),i.addEventListener(`squeezestart`,I),i.addEventListener(`squeezeend`,I),i.addEventListener(`end`,L),i.addEventListener(`inputsourceschange`,R),b.xrCompatible!==!0&&await n.makeXRCompatible(),O=t.getPixelRatio(),t.getSize(D),_&&`createProjectionLayer`in XRWebGLBinding.prototype){let r=null,s=null,c=null;b.depth&&(c=b.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,r=b.stencil?st:M,s=b.stencil?Te:mt);let l={colorFormat:n.RGBA8,depthFormat:c,scaleFactor:a};f=this.getBinding(),p=f.createProjectionLayer(l),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),C=new o(p.textureWidth,p.textureHeight,{format:ge,type:Ct,depthTexture:new e(p.textureWidth,p.textureHeight,s,void 0,void 0,void 0,void 0,void 0,void 0,r),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let e={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(i,n,e),i.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),C=new o(m.framebufferWidth,m.framebufferHeight,{format:ge,type:Ct,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),u=null,s=await i.requestReferenceSpace(c),ie.setContext(i),ie.start(),r.isPresenting=!0,r.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function R(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=E.indexOf(n);r>=0&&(E[r]=null,T[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=E.indexOf(n);if(r===-1){for(let e=0;e<T.length;e++)if(e>=E.length){E.push(n),r=e;break}else if(E[e]===null){E[e]=n,r=e;break}if(r===-1)break}let i=T[r];i&&i.connect(n)}}function ne(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(i===null)return;let t=e.near,n=e.far;v.texture!==null&&(v.depthNear>0&&(t=v.depthNear),v.depthFar>0&&(n=v.depthFar)),P.near=j.near=A.near=t,P.far=j.far=A.far=n,(ee!==P.near||F!==P.far)&&(i.updateRenderState({depthNear:P.near,depthFar:P.far}),ee=P.near,F=P.far),P.layers.mask=e.layers.mask|6,A.layers.mask=P.layers.mask&-5,j.layers.mask=P.layers.mask&-3;let r=e.parent,a=P.cameras;ne(P,r);for(let e=0;e<a.length;e++)ne(a[e],r);P.projectionMatrix.copy(A.projectionMatrix),P.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),re(e,P,r)};function re(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=w*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(p!==null||m!==null)return l},this.setFoveation=function(e){l=e,p!==null&&(p.fixedFoveation=e),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=e)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(P)},this.getCameraTexture=function(e){return y[e]};let z=null,ie=new on;ie.setAnimationLoop(function(e,n){if(d=n.getViewerPose(u||s),h=n,d!==null){let e=d.views;m!==null&&(t.setRenderTargetFramebuffer(C,m.framebuffer),t.setRenderTarget(C));let n=!1;e.length!==P.cameras.length&&(P.cameras.length=0,n=!0);for(let r=0;r<e.length;r++){let i=e[r],a=null;if(m!==null)a=m.getViewport(i);else{let e=f.getViewSubImage(p,i);a=e.viewport,r===0&&(t.setRenderTargetTextures(C,e.colorTexture,e.depthStencilTexture),t.setRenderTarget(C))}let o=N[r];o===void 0&&(o=new x,o.layers.enable(r),o.viewport=new ye,N[r]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),r===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),n===!0&&P.cameras.push(o)}let a=i.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&i.depthUsage==`gpu-optimized`&&_){f=r.getBinding();let t=f.getDepthInformation(e[0]);t&&t.isValid&&t.texture&&v.init(t,i.renderState)}if(a&&a.includes(`camera-access`)&&_){t.state.unbindTexture(),f=r.getBinding();for(let t=0;t<e.length;t++){let n=e[t].camera;if(n){let e=y[n];e||(e=new te,y[n]=e);let t=f.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<T.length;e++){let t=E[e],r=T[e];t!==null&&r!==void 0&&r.update(t,n,u||s)}z&&z(e,n),n.detectedPlanes&&r.dispatchEvent({type:`planesdetected`,data:n}),h=null}),this.setAnimationLoop=function(e){z=e},this.dispose=function(){}}},sc=new be,cc=new U;cc.set(-1,0,0,0,1,0,0,0,1);function lc(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(sc.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(cc),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,at(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function uc(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?g(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):g(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var dc=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fc=null;function pc(){return fc===null&&(fc=new c(dc,16,16,N,fe),fc.name=`DFG_LUT`,fc.minFilter=B,fc.magFilter=B,fc.wrapS=et,fc.wrapT=et,fc.generateMipmaps=!1,fc.needsUpdate=!0),fc}var mc=class{constructor(e={}){let{canvas:t=f(),context:n=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:m=!1,outputBufferType:h=Ct}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);_=n.getContextAttributes().alpha}else _=s;let y=h,b=new Set([R,ct,F]),x=new Set([Ct,mt,ve,Te,rt,tt]),S=new Uint32Array(4),C=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,E=null,O=[],k=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,M=!1,N=null,ee=null,te=null,L=null;this._outputColorSpace=v;let ne=0,re=0,z=null,ae=-1,oe=null,se=new ye,ce=new ye,le=null,ue=new _e(0),pe=0,me=t.width,he=t.height,ge=1,xe=null,Se=null,Ce=new ye(0,0,me,he),we=new ye(0,0,me,he),Ee=!1,et=new i,nt=new de,it=!1,at=!1,ot=new be,st=new H,lt=new ye,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function ft(){return z===null?ge:1}let B=n;function pt(e,n){return t.getContext(e,n)}let ht,gt,V,_t,vt,yt,bt,xt,St,Et,en,tn,nn,rn,an,U,W,cn,ln,un,dn,fn,pn;try{let e={alpha:!0,depth:r,stencil:a,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,gn,!1),t.addEventListener(`webglcontextrestored`,_n,!1),t.addEventListener(`webglcontextcreationerror`,vn,!1),B===null){let t=`webgl2`;if((B=pt(t,e))===null)throw pt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}mn()}catch(e){throw t.removeEventListener(`webglcontextlost`,gn,!1),t.removeEventListener(`webglcontextrestored`,_n,!1),t.removeEventListener(`webglcontextcreationerror`,vn,!1),P(`WebGLRenderer: `+e.message),e}function mn(){ht=new mr(B),ht.init(),dn=new nc(B,ht),gt=new En(B,ht,e,dn),V=new ec(B,ht),gt.reversedDepthBuffer&&m&&V.buffers.depth.setReversed(!0),ee=B.createFramebuffer(),te=B.createFramebuffer(),L=B.createFramebuffer(),_t=new _r(B),vt=new ss,yt=new tc(B,ht,V,vt,gt,dn,_t),bt=new pr(j),xt=new sn(B),fn=new wn(B,xt),St=new hr(B,xt,_t,fn),Et=new yr(B,St,xt,fn,_t),cn=new vr(B,gt,yt),an=new er(vt),en=new os(j,bt,ht,gt,fn,an),tn=new lc(j,vt),nn=new ds,rn=new vs(ht),W=new Cn(j,bt,V,Et,_,l),U=new Es(j,Et,gt),pn=new uc(B,_t,gt,V),ln=new Tn(B,ht,_t),un=new gr(B,ht,_t),_t.programs=en.programs,j.capabilities=gt,j.extensions=ht,j.properties=vt,j.renderLists=nn,j.shadowMap=U,j.state=V,j.info=_t}y!==1009&&(A=new xr(y,t.width,t.height,c,r,a));let hn=new oc(j,B);this.xr=hn,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=ht.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ht.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(e){e!==void 0&&e!==ge&&(ge=e,this.setSize(me,he,!1))},this.getSize=function(e){return e.set(me,he)},this.setSize=function(e,n,r=!0){hn.isPresenting?g(`WebGLRenderer: Can't change size while VR device is presenting.`):(me=e,he=n,t.width=Math.floor(e*ge),t.height=Math.floor(n*ge),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(me*ge,he*ge).floor()},this.setDrawingBufferSize=function(e,n,r){me=e,he=n,ge=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(y===1009)P(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){g(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}A.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(se)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),V.viewport(se.copy(Ce).multiplyScalar(ft()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),V.scissor(ce.copy(we).multiplyScalar(ft()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(e){V.setScissorTest(Ee=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor(...arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(z!==null){let t=z.texture.format;e=b.has(t)}if(e){let e=z.texture.type,t=x.has(e),n=W.getClearColor(),r=W.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(S[0]=i,S[1]=a,S[2]=o,S[3]=r,B.clearBufferuiv(B.COLOR,0,S)):(C[0]=i,C[1]=a,C[2]=o,C[3]=r,B.clearBufferiv(B.COLOR,0,C))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),N=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,gn,!1),t.removeEventListener(`webglcontextrestored`,_n,!1),t.removeEventListener(`webglcontextcreationerror`,vn,!1),A!==null&&A.dispose(),W.dispose(),nn.dispose(),rn.dispose(),yt.dispose(),vt.dispose(),bt.dispose(),Et.dispose(),St.dispose(),fn.dispose(),pn.dispose(),en.dispose(),hn.dispose(),hn.removeEventListener(`sessionstart`,xn),hn.removeEventListener(`sessionend`,Sn),tr.stop()};function gn(e){e.preventDefault(),D(`WebGLRenderer: Context Lost.`),M=!0}function _n(){D(`WebGLRenderer: Context Restored.`),M=!1;let e=_t.autoReset,t=U.enabled,n=U.autoUpdate,r=U.needsUpdate,i=U.type;mn(),_t.autoReset=e,U.enabled=t,U.autoUpdate=n,U.needsUpdate=r,U.type=i}function vn(e){P(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function G(e){let t=e.target;t.removeEventListener(`dispose`,G),function(e){(function(e){let t=vt.get(e).programs;t!==void 0&&(t.forEach(function(e){en.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&en.releaseShaderCache(e)})(e),vt.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ut);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=fr(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=St.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;fn.setup(i,r,s,n,c);let h,g=ln;if(c!==null&&(h=xt.get(c),(g=un).setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*ft()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*ft()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(ht.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?xt.get(c).bytesPerElement:1,o=vt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function yn(e,t,n,r){N!==null&&e.isNodeMaterial&&N.setObject(r,e),it===!0&&an.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,cr(e,t,r),e.side=0,e.needsUpdate=!0,cr(e,t,r),e.side=2):cr(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),N!==null&&N.renderStart(e,t,n),E=rn.get(n),E.init(t),k.push(E),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),E.setupLights(),N!==null&&N.updateLights(E.state.lightsArray),at=this.localClippingEnabled,(it=an.init(this.clippingPlanes,at))===!0&&an.setGlobalState(this.clippingPlanes,t),N!==null&&U.render(E.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];yn(o,n,t,e),r.add(o)}else yn(i,n,t,e),r.add(i)}}),E=k.pop(),N!==null&&N.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=vt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ht.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let bn=null;function xn(){tr.stop()}function Sn(){tr.start()}let tr=new on;tr.setAnimationLoop(function(e){bn&&bn(e)}),typeof self<`u`&&tr.setContext(self),this.setAnimationLoop=function(e){bn=e,hn.setAnimationLoop(e),e===null?tr.stop():tr.start()},hn.addEventListener(`sessionstart`,xn),hn.addEventListener(`sessionend`,Sn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){P(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(M===!0)return;N!==null&&N.renderStart(e,t);let n=hn.enabled===!0&&hn.isPresenting===!0,r=A!==null&&(z===null||n)&&A.begin(j,z);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),hn.enabled===!0&&hn.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(hn.cameraAutoUpdate===!0&&hn.updateCamera(t),t=hn.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,z),E=rn.get(e,k.length),E.init(t),E.state.textureUnits=yt.getTextureUnits(),k.push(E),ot.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?nt.setFromArrayCamera(t):et.setFromProjectionMatrix(ot,ie,t.reversedDepth),at=this.localClippingEnabled,it=an.init(this.clippingPlanes,at),T=nn.get(e,O.length),T.init(),O.push(T),this.info.render.frame++,hn.enabled===!0&&hn.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&nr(e,t,-1/0,j.sortObjects)}nr(e,t,0,j.sortObjects),T.finish(),N!==null&&N.updateLights(E.state.lightsArray),j.sortObjects===!0&&T.sort(xe,Se),(dt=hn.enabled===!1||hn.isPresenting===!1||hn.hasDepthSensing()===!1)&&W.addToRenderList(T,e),this.info.autoReset===!0&&this.info.reset(),it===!0&&an.beginShadows();let i=E.state.shadowsArray;if(U.render(i,e,t),it===!0&&an.endShadows(),(r&&A.hasRenderPass())===!1){let n=T.opaque,r=T.transmissive;if(E.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)ir(n,r,e,i[t]);dt&&W.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];rr(T,e,n,n.viewport)}}else r.length>0&&ir(n,r,e,t),dt&&W.render(e),rr(T,e,t)}z!==null&&re===0&&(yt.updateMultisampleRenderTarget(z),yt.updateRenderTargetMipmap(z)),r&&A.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),fn.resetDefaultState(),ae=-1,oe=null,k.pop(),k.length>0?(E=k[k.length-1],yt.setTextureUnits(E.state.textureUnits),it===!0&&an.setGlobalState(j.clippingPlanes,E.state.camera)):E=null,O.pop(),T=O.length>0?O[O.length-1]:null,N!==null&&N.renderEnd()};function nr(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)E.pushLight(e),e.castShadow&&E.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?nt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&lt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ot);let i=Et.update(e),a=e.material;a.visible&&T.push(e,i,a,n,lt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?nt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Et.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),lt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),lt.copy(e.boundingSphere.center)),lt.applyMatrix4(e.matrixWorld).applyMatrix4(ot)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&T.push(e,i,c,n,lt.z,s,t)}}else a.visible&&T.push(e,i,a,n,lt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)nr(i[e],t,n,r)}function rr(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;E.setupLightsView(n),it===!0&&an.setGlobalState(j.clippingPlanes,n),r&&V.viewport(se.copy(r)),i.length>0&&ar(i,t,n),a.length>0&&ar(a,t,n),o.length>0&&ar(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function ir(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[r.id]===void 0){let e=ht.has(`EXT_color_buffer_half_float`)||ht.has(`EXT_color_buffer_float`);E.state.transmissionRenderTarget[r.id]=new o(1,1,{generateMipmaps:!0,type:e?fe:Ct,minFilter:wt,samples:Math.max(4,gt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Tt.workingColorSpace})}let i=E.state.transmissionRenderTarget[r.id],s=r.viewport||se;i.setSize(s.z*j.transmissionResolutionScale,s.w*j.transmissionResolutionScale);let c=j.getRenderTarget(),l=j.getActiveCubeFace(),u=j.getActiveMipmapLevel();j.setRenderTarget(i),j.getClearColor(ue),(pe=j.getClearAlpha())<1&&j.setClearColor(0xffffff,.5),j.clear(),dt&&W.render(n);let d=j.toneMapping;j.toneMapping=0;let f=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),E.setupLightsView(r),it===!0&&an.setGlobalState(j.clippingPlanes,r),ar(e,n,r),yt.updateMultisampleRenderTarget(i),yt.updateRenderTargetMipmap(i),ht.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,or(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(yt.updateMultisampleRenderTarget(i),yt.updateRenderTargetMipmap(i))}j.setRenderTarget(c,l,u),j.setClearColor(ue,pe),f!==void 0&&(r.viewport=f),j.toneMapping=d}function ar(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&or(o,t,n,s,l,c)}}function or(e,t,n,r,i,a){N!==null&&i.isNodeMaterial&&N.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function sr(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function cr(e,t,n){t.isScene!==!0&&(t=ut);let r=vt.get(e),i=E.state.lights,a=E.state.shadowsArray,o=i.state.version,s=en.getParameters(e,i.state,a,t,n,E.state.lightProbeGridArray),c=en.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=bt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,G),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return dr(e,s),d}else s.uniforms=en.getUniforms(e),N!==null&&e.isNodeMaterial&&N.build(e,n,s),e.onBeforeCompile(s,j),d=en.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=an.uniform),dr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=sr(E.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function lr(e,t,n,r,i){let a=vt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=cr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function ur(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ro.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function dr(e,t){let n=vt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function fr(e,t,n,r,i){t.isScene!==!0&&(t=ut),yt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=z===null?j.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Tt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=bt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(h=j.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=vt.get(r),y=E.state.lights;if(it===!0&&(at===!0||e!==oe)){let t=e===oe&&r.id===ae;an.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==an.numPlanes||v.numIntersection!==an.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===sr(E.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?lr(r,t,i,s,h):cr(r,t,i),N&&r.isNodeMaterial&&N.onUpdateProgram(r,S,v));let C=!1,T=!1,D=!1,O=S.getUniforms(),k=v.uniforms;if(V.useProgram(S.program)&&(D=T=C=!0),r.id!==ae&&(ae=r.id,T=!0),C||oe!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(B,`projectionMatrix`,e.projectionMatrix),O.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(B,st.setFromMatrixPosition(e.matrixWorld)),gt.logarithmicDepthBuffer&&O.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),oe!==e&&(oe=e,D=T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(B,`sunShadowMap`,y.state.sunShadowMap,yt),y.state.directionalShadowMap.length>0&&O.setValue(B,`directionalShadowMap`,y.state.directionalShadowMap,yt),y.state.spotShadowMap.length>0&&O.setValue(B,`spotShadowMap`,y.state.spotShadowMap,yt),y.state.pointShadowMap.length>0&&O.setValue(B,`pointShadowMap`,y.state.pointShadowMap,yt)),i.isSkinnedMesh){O.setOptional(B,i,`bindMatrix`),O.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(B,`boneTexture`,e.boneTexture,yt))}i.isBatchedMesh&&(O.setOptional(B,i,`batchingTexture`),O.setValue(B,`batchingTexture`,i._matricesTexture,yt),O.setOptional(B,i,`batchingIdTexture`),O.setValue(B,`batchingIdTexture`,i._indirectTexture,yt),O.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(B,`batchingColorTexture`,i._colorsTexture,yt));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&cn.update(i,n,S),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=pc()),T){if(O.setValue(B,`toneMappingExposure`,j.toneMappingExposure),v.needsLights&&br(k,D),a&&r.fog===!0&&tn.refreshFogUniforms(k,a),tn.refreshMaterialUniforms(k,r,ge,he,E.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=w,t=0;for(let n of E.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution,k.probesIntensity.value=e.intensity}ro.upload(B,ur(v),k,yt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ro.upload(B,ur(v),k,yt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(B,`center`,i.center),O.setValue(B,`modelViewMatrix`,i.modelViewMatrix),O.setValue(B,`normalMatrix`,i.normalMatrix),O.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];pn.update(n,S),pn.bind(n,S)}}return S}function br(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return re},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(e,t,n){let r=vt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),vt.get(e.texture).__webglTexture=t,vt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=vt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){z=e,ne=t,re=n;let r=null,i=!1,a=!1;if(e){let o=vt.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),se.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest,V.viewport(se),V.scissor(ce),V.setScissorTest(le),ae=-1;return}if(o.__webglFramebuffer===void 0)yt.setupRenderTarget(e);else if(o.__hasExternalTextures)yt.rebindTextures(e,vt.get(e.texture).__webglTexture,vt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&vt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);yt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=vt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&yt.useMultisampledRTT(e)===!1?vt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,se.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest}else se.copy(Ce).multiplyScalar(ge).round(),ce.copy(we).multiplyScalar(ge).round(),le=Ee;if(n!==0&&(r=ee),V.bindFramebuffer(B.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(se),V.scissor(ce),V.setScissorTest(le),i){let r=vt.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=vt.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=vt.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}ae=-1};function Sr(e){let t=vt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=gt.textureFormatReadable(e.format),t.__typeReadable=gt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){P(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=vt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=V.getBoundFramebuffer(B.READ_FRAMEBUFFER);V.bindFramebuffer(B.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=Sr(o);if(u.__formatReadable===!1){P(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){P(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,dn.convert(c),dn.convert(l),a)}finally{V.bindFramebuffer(B.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=vt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=V.getBoundFramebuffer(B.READ_FRAMEBUFFER);V.bindFramebuffer(B.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let f=Sr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,p),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,dn.convert(u),dn.convert(d),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),V.bindFramebuffer(B.READ_FRAMEBUFFER,o);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await I(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,p),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(p),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;yt.setTexture2D(e,0),V.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=dn.convert(t.format),_=dn.convert(t.type),v;t.isData3DTexture?(yt.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(yt.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(yt.setTexture2D(t,0),v=B.TEXTURE_2D),V.activeTexture(B.TEXTURE0),V.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(B.UNPACK_ROW_LENGTH),b=V.getParameter(B.UNPACK_IMAGE_HEIGHT),x=V.getParameter(B.UNPACK_SKIP_PIXELS),S=V.getParameter(B.UNPACK_SKIP_ROWS),C=V.getParameter(B.UNPACK_SKIP_IMAGES);V.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(B.UNPACK_SKIP_PIXELS,l),V.pixelStorei(B.UNPACK_SKIP_ROWS,u),V.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=vt.get(e),r=vt.get(t),h=vt.get(n.__renderTarget),g=vt.get(r.__renderTarget);V.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,vt.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,vt.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||vt.has(e)){let n=vt.get(e),r=vt.get(t);V.bindFramebuffer(B.READ_FRAMEBUFFER,te),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,L);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(B.UNPACK_ROW_LENGTH,y),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(B.UNPACK_SKIP_PIXELS,x),V.pixelStorei(B.UNPACK_SKIP_ROWS,S),V.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){vt.get(e).__webglFramebuffer===void 0&&yt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?yt.setTextureCube(e,0):e.isData3DTexture?yt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?yt.setTexture2DArray(e,0):yt.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){ne=0,re=0,z=null,V.reset(),fn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ie}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tt._getUnpackColorSpace()}},hc=Math.PI/180,gc=.08,_c=[{id:`spineA`,parent:null,length:1.4,radius:.13,mass:.3},{id:`spineB`,parent:`spineA`,length:1.3,radius:.12,mass:.26},{id:`neck`,parent:`spineB`,length:1.4,radius:.09,mass:.05},{id:`skull`,parent:`neck`,length:.85,radius:.17,mass:.04},{id:`tailA`,parent:null,length:1.9,radius:.12,mass:.13},{id:`tailB`,parent:`tailA`,length:1.7,radius:.08,mass:.05},{id:`tailC`,parent:`tailB`,length:1.3,radius:.045,mass:.02},{id:`femur`,parent:null,attach:[0,.15],length:1.02,radius:.11,mass:.045,lateral:.34},{id:`tibia`,parent:`femur`,length:.89,radius:.08,mass:.015,lateral:.34},{id:`foot`,parent:`tibia`,length:.35,radius:.07,mass:.004,lateral:.34},{id:`toes`,parent:`foot`,length:.36,radius:.08,mass:.003,lateral:.34},{id:`humerus`,parent:`spineB`,attach:[-.1,.55],length:.85,radius:.08,mass:.006,lateral:.4},{id:`forearm`,parent:`humerus`,length:.54,radius:.065,mass:.003,lateral:.4},{id:`hand`,parent:`forearm`,length:.2,radius:.065,mass:.001,lateral:.4},{id:`fingers`,parent:`hand`,length:.2,radius:.065,mass:.001,lateral:.4}];function vc(e,t,n){let r=(e-(t-1)/2)*.28;return{spread:r,reach:n*(1-Math.abs(r)*.45)}}var yc={length:.3,radius:.06},bc={spineA:`spine`,spineB:`spine`,tailA:`tail`,tailB:`tail`,tailC:`tail`};function xc(e,t){let n=new Map,r=n=>(e[n]+(t[bc[n]]??0))*hc;for(let e of _c){let t=e.parent?n.get(e.parent):null,i=t?t.end:[0,0];if(e.attach){let[t,n]=e.attach,a=r(e.parent??`spineA`);i=[i[0]+t*Math.cos(a)+n*Math.sin(a),i[1]+t*Math.sin(a)-n*Math.cos(a)]}let a=r(e.id);n.set(e.id,{start:i,end:[i[0]+e.length*Math.cos(a),i[1]+e.length*Math.sin(a)]})}return n}function Sc(e,t=[],n={},r=e){let i=xc(e,n),a=r===e?i:xc(r,n),o=1/0;for(let{start:e,end:t}of[...i.values(),...a.values()])o=Math.min(o,e[1],t[1]);let s=[];for(let e of _c)for(let t of e.lateral?[-1,1]:[0]){let{start:n,end:r}=(t===1?a:i).get(e.id),c=t*(e.lateral??0);s.push({id:e.id+(t===0?``:t<0?`L`:`R`),bone:e.id,radius:e.radius,length:e.length,mass:e.mass,start:[n[0],n[1]-o,c],end:[r[0],r[1]-o,c]})}return{segments:s,spikes:t.map(e=>rl(e,s))}}var Cc={femur:`hip`,tibia:`hip`,foot:`hip`,toes:`hip`,humerus:`shoulder`,forearm:`shoulder`,hand:`shoulder`,fingers:`shoulder`},wc={id:(e,t)=>t.startsWith(Cc[e])?e+t.at(-1):`${e}@${t}`,at(e,t,n=0){let[r,i]=[[`femur`,`tibia`,`foot`,`toes`],[`humerus`,`forearm`,`hand`,`fingers`]],a=(t.startsWith(`hip`)?r:i)[n]+t.at(-1);return e.limbs&&e.segments.filter(e=>e.joint===t)[n]||e.segments.find(e=>e.id===a)}};function Tc({start:e,end:t,length:n,across:r}){let i=t.map((t,r)=>(t-e[r])/n),a=[r[1]*i[2]-r[2]*i[1],r[2]*i[0]-r[0]*i[2],r[0]*i[1]-r[1]*i[0]];return{along:i,dorsal:a,across:r,at:(t,n,o)=>e.map((e,s)=>e+i[s]*t+a[s]*n+r[s]*o)}}function Ec({start:e,end:t,length:n}){let r=[(t[0]-e[0])/n,(t[1]-e[1])/n];return{along:r,dorsal:[-r[1],r[0]],at:(t,n,i)=>[e[0]+r[0]*t-r[1]*n,e[1]+r[1]*t+r[0]*n,i]}}var el={nose:{id:`spikeNose`,on:`skull`,along:.8,dorsal:.8,lean:.35},brow:{id:`spikeBrow`,on:`skull`,along:.22,dorsal:1,lean:.1},back:{id:`spikeBack`,on:`spineB`,along:.35,dorsal:2.4,lean:-.25},tailTip:{id:`spikeTail`,on:`tailC`,along:.97,dorsal:-1,lean:1,upright:-1},heel:{id:`spikeHeel`,on:`footL`,along:.12,dorsal:-.6,lean:-.35,upright:-1},thumbL:{id:`spikeL`,on:`handL`,along:.3,dorsal:0,lean:0,upright:.85,medial:1},thumbR:{id:`spikeR`,on:`handR`,along:.3,dorsal:0,lean:0,upright:.85,medial:-1}},tl=Object.keys(el),nl=Object.fromEntries(tl.map(e=>[e,el[e].id]));function rl(e,t,n=null){let{id:r,on:i,along:a,dorsal:o,lean:s,upright:c=1,medial:l=0}=el[e],u=n?.[e],d=u?t.find(e=>e.joint===u&&i.startsWith(e.bone)):t.find(e=>e.id===i),f=u&&l?u.endsWith(`L`)?1:-1:l;if(d.across){let e=Tc(d),t=e.dorsal.map((t,n)=>t*c+e.along[n]*s+e.across[n]*f*.5);return{id:r,at:e.at(d.length*a,d.radius*o,f*d.radius*.6),direction:t}}let{along:p,dorsal:m,at:h}=Ec(d),g=(d.end[2]-d.start[2])/d.length;return{id:r,at:h(d.length*a,d.radius*o,d.start[2]+g*d.length*a+f*d.radius*.6),direction:[m[0]*c+p[0]*s,m[1]*c+p[1]*s,g*s+f*.5]}}var il=(e,t)=>({...e,spikes:t.map(t=>rl(t,e.segments,e.limbs))});function al(e){return Object.fromEntries(_c.map(({id:t})=>{let{start:n,end:r}=(e.upright??e).segments.find(e=>e.bone===t);return[t,Math.atan2(r[1]-n[1],r[0]-n[0])/hc]}))}function ol(e){let t=t=>e.segments.find(e=>e.id===t),n=e=>e.across?Tc(e):Ec(e),r=n(t(`spineA`)),i=t(`spineB`),a=n(i),o=[],s=({across:e})=>e?{across:e}:null;for(let[n,c]of[[`L`,-1],[`R`,1]]){let l=wc.at(e,`hip${n}`).start,u=wc.at(e,`shoulder${n}`).start;o.push({id:`ilium${n}`,start:r.at(-.42,.06,c*.17),end:r.at(.5,.04,c*.2),widths:[.05,.17,.06]},{id:`sacrum${n}`,start:r.at(0,0,0),end:l,widths:[.07,.06,.11]},{id:`ischium${n}`,start:l,end:r.at(-.6,-.4,c*.08),widths:[.08,.03,.055]},{id:`pubis${n}`,start:l,end:r.at(.5,-.42,c*.14),widths:[.08,.045,.1]},{id:`scapula${n}`,start:a.at(i.length-.75,-.06,c*.3),end:u,widths:[.13,.055,.1]},{id:`coracoid${n}`,start:u,end:a.at(i.length-.1,-.64,c*.06),widths:[.1,.1,.05]}),o.slice(-6).forEach((e,n)=>Object.assign(e,s(n<4?t(`spineA`):i)))}return o}function sl(e){let t=0,n=0,r=0,i=1/0,a=-1/0,o=new Set;for(let s of e.segments){t+=s.mass,n+=s.mass*(s.start[0]+s.end[0])/2,r+=s.mass*(s.start[1]+s.end[1])/2;for(let e of[s.start,s.end])e[1]>gc||(o.add(s.bone),i=Math.min(i,e[0]),a=Math.max(a,e[0]))}return n/=t,r/=t,{comX:n,comY:r,supportMin:i,supportMax:a,margin:Math.min(n-i,a-n),stable:n>=i&&n<=a,contacts:[...o]}}function cl(e){let t=t=>{let{start:n,end:r}=(e.upright??e).segments.find(e=>e.id===t);return Math.atan2(r[1]-n[1],r[0]-n[0])/hc},n=[t(`spineB`)+180,t(`spineA`)+180,t(`tailA`),t(`tailB`)],r={degrees:0,joint:null};return[`midback`,`hips`,`tail`].forEach((e,t)=>{let i=Math.abs((n[t+1]-n[t]+540)%360-180);i>r.degrees&&(r={degrees:i,joint:e})}),{...r,broken:r.degrees>20}}var ll=Math.PI/180,ul=Object.fromEntries(_c.map(e=>[e.id,e])),dl=[`hipL`,`hipR`,`shoulderL`,`shoulderR`],fl={hipL:`leg`,hipR:`leg`,shoulderL:`arm`,shoulderR:`arm`,heel:`hipL`,thumbL:`shoulderL`,thumbR:`shoulderR`},pl=e=>!e||Object.keys(fl).every(t=>e[t]===fl[t]),ml={leg:[`femur`,`tibia`,`foot`,`toes`],arm:[`humerus`,`forearm`,`hand`,`fingers`]},hl=[`spineA`,`spineB`,`neck`,`skull`,`tailA`,`tailB`,`tailC`],gl={hip:ul.femur.lateral,shoulder:ul.humerus.lateral},_l=e=>e.slice(0,-1),vl=e=>e.endsWith(`L`)?-1:1,yl={femur:296,tibia:250,foot:298,toes:0},bl={hip:{leg:yl,arm:{humerus:246,forearm:292,hand:275,fingers:0}},shoulder:{leg:yl,arm:{humerus:262,forearm:276,hand:275,fingers:0}}},xl={leg:{femur:350,tibia:192,foot:330,toes:0},arm:{humerus:200,forearm:320,hand:275,fingers:0}},Sl={leg:e=>({femur:322+e*.4,tibia:232+e*.4,foot:285,toes:315}),arm:e=>({humerus:250+e*.4,forearm:310+e*.4,hand:305,fingers:290})},Cl=35,wl=(e,t)=>ul[e].length*Math.sin(t*ll),Tl=e=>-Object.entries(e).reduce((e,[t,n])=>e+wl(t,n),0),El=(e,t,n)=>Object.fromEntries(Object.keys(e).map(r=>[r,e[r]+(t[r]-e[r])*n]));function eu(e,t,n){let r=Math.sign(e(t));if(r===Math.sign(e(n)))return Math.abs(e(t))<Math.abs(e(n))?t:n;for(let i=0;i<40;i++){let i=(t+n)/2;Math.sign(e(i))===r?t=i:n=i}return(t+n)/2}var tu=(e,t,n)=>n>=Tl(t)-1e-9?t:El(t,xl[e],eu(r=>Tl(El(t,xl[e],r))-n,0,1)),nu=(e,...t)=>t.reduce((e,[t,n])=>e.map((e,r)=>e+t[r]*n),e);function ru(e,t=[],{straight:n=!1}={}){let{limbs:r,trunk:i,reach:a,anchor:o,sag:s}=e,c=n?{hip:0,shoulder:0}:e.lean,l={spineA:c.hip,spineB:c.shoulder,neck:0,skull:0,tailA:c.hip*.6,tailB:c.hip*.3,tailC:0},u=new Map,d=(e,t,r,i,a,o={})=>{let{along:s,dorsal:c,across:l}=function(e,t){let[n,r]=[Math.cos(e*ll),Math.sin(e*ll)],[i,a]=[Math.cos(t*ll),Math.sin(t*ll)];return{along:[n,r*i,r*a],dorsal:[-r,n*i,n*a],across:[0,-a,i]}}(i,a),{length:d,radius:f,mass:p}=ul[t];return u.set(e,{id:e,bone:t,radius:f,length:d,mass:p,start:r,end:nu(r,[s,d]),...n?{}:{across:l},...o}),{along:s,dorsal:c,across:l}},f={};for(let e of hl){let{parent:t}=ul[e];f[e]=d(e,e,t?u.get(t).end:[0,0,0],i[e],l[e])}let p={hip:[`spineA`,[0,0,0],ul.femur.attach],shoulder:[`spineB`,u.get(`spineB`).end,ul.humerus.attach]};for(let e of dl){let[t,n,[i,o]]=p[_l(e)],l=f[t],m=nu(n,[l.along,i],[l.dorsal,-o],[l.across,vl(e)*gl[_l(e)]]);for(let t of ml[r[e]])d(wc.id(t,e,r),t,m,a[e][t],c[_l(e)]-(s?.[e]??0),{joint:e}),m=u.get(wc.id(t,e,r)).end}let m=[...u.values()],h=Math.min(...m.flatMap(e=>[e.start[1],e.end[1]])),g=o?o.z-m.find(e=>e.joint===o.joint&&e.bone===ml[r[o.joint]][2]).end[2]:0,_=([e,t,n])=>[e,t-h,n+g],v=_c.flatMap(({id:e})=>m.filter(t=>t.bone===e)).map(e=>({...e,start:_(e.start),end:_(e.end)})),y={segments:v,limbs:r,spikes:t.map(e=>rl(e,v,r))};if(n)return{...y,stance:{...e,lean:c}};let b=new Set(dl.filter(e=>wc.at(y,e,3).start[1]<.08));return{...y,stance:{...e,down:b},upright:ru(e,t,{straight:!0})}}function iu(e,t,n){let[r,i]=[Tl(n[`${e}L`]),Tl(n[`${e}R`])],a=Math.atan(.38*Math.abs(r-i)/(2*gl[e]))/ll;return{short:Math.min(r,i),lean:a,way:r>i?1:-1}}var au=e=>Object.fromEntries(dl.map(t=>[t,bl.hip[e[t]]])),ou=.05;function su(e,t,n){let r={},i=n;for(let[n,a]of[[`tailA`,.3],[`tailB`,.7],[`tailC`,1]]){let o=180+e+t*a;i+wl(n,o)<0&&(o=180+Math.asin(Math.min(1,i/ul[n].length))/ll),r[n]=o,i=Math.max(0,i+wl(n,o))}return r}function cu(e,t,n,r,i){let a={};for(let t of dl){let n=bl[_l(t)][e[t]],i=ml[e[t]][0];a[t]=t.startsWith(`hip`)?{...n,[i]:n[i]+r}:n}let o={},s=new Set,[c,l]=[e=>Math.cos(e*ll),e=>Math.sin(e*ll)],u=t-4,d=iu(`hip`,e,a),f=d.lean*(1-i),p=d.short*c(f)+gl.hip*l(f),m=i?p+(Tl(yl)-p)*i:p,h=(e,t,n,r,i)=>(r+(vl(e)===i?-1:1)*gl[t]*l(n))/c(n);for(let t of[`hipL`,`hipR`]){let n=h(t,`hip`,f,m,d.way);o[t]=tu(e[t],a[t],n),n<=Tl(a[t])+1e-6&&s.add(t)}let g=m+ul.femur.attach[1]*c(t)*c(f),[_,v]=ul.humerus.attach,y=e=>g+ul.spineA.length*l(t)*c(f)+((ul.spineB.length+_)*l(u)-v*c(u))*c(e),b=iu(`shoulder`,e,au(e)),x=(e,t,n)=>(y(e)+t*gl.shoulder*l(e))/c(e)-n,[S,C]=[1,-1].map(e=>Tl(a[`shoulder${e===b.way?`R`:`L`}`])),w=0;if(b.lean===0)w=x(0,0,S)>0?d.way*f:0;else if(x(0,-1,b.short)>0){let e=x(b.lean,-1,b.short)<0?eu(e=>x(e,-1,b.short),0,b.lean):b.lean,[t,n]=[x(b.lean,-1,S),x(b.lean,1,C)],r=t<=0?0:Math.min(1,t/Math.max(1e-6,t-n));w=b.way*e*(1-r)+d.way*f*r}let[T,E]=[Math.abs(w),Math.sign(w)||1];for(let n of[`shoulderL`,`shoulderR`]){let r=h(n,`shoulder`,T,y(T),E),i=e[n],c=r<=Tl(a[n])+1e-9;c&&s.add(n),o[n]=c?tu(i,a[n],r):Sl[i](t)}return{limbs:e,reach:o,down:s,chestHeight:y(T),lean:{hip:d.way*f,shoulder:E*T},trunk:{spineA:t,spineB:u,neck:24+t*.7,skull:-14,...su(t,n,g)}}}var lu={femur:357,tibia:181,foot:345,toes:0};function uu(e,{tilt:t,droop:n,spikeSockets:r=[],held:i=0}){let a=r=>cu(e,t,n,r,i),o=ru(a(0),r),s=o.stance.down.has(`shoulderL`)||o.stance.down.has(`shoulderR`);return i||s||sl(o).contacts.some(e=>e.startsWith(`tail`))?o:ru(a(eu(e=>{let t=ru(a(e),r),n=t.segments.filter(e=>e.joint?.startsWith(`hip`)&&(e.bone===`toes`||e.bone===`fingers`));return n.reduce((e,t)=>e+t.start[0]+t.end[0],0)/(2*n.length)-sl(t).comX},-35,Cl)),r)}function du(e,t,n=45){let{short:r,lean:i}=iu(`shoulder`,e,au(e)),a=Math.min(...[`L`,`R`].map(t=>Tl(bl.shoulder[e[`shoulder${t}`]])))-ou,o=Math.min(r,a)*Math.cos(i*ll)+gl.shoulder*Math.sin(i*ll),s=t;for(;s<n&&cu(e,s,0,0,!1).chestHeight<o;)s+=.5;return s}var fu=(e,t,n)=>(t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0]);function pu(e,t=.08){let n=e.segments.flatMap(e=>[e.start,e.end]).filter(e=>e[1]<=t).map(([e,,t])=>[e,t]).sort((e,t)=>e[0]-t[0]||e[1]-t[1]),r=e=>{let t=[];for(let n of e){for(;t.length>1&&fu(t.at(-2),t.at(-1),n)<=1e-12;)t.pop();t.push(n)}return t.slice(0,-1)};return[...r(n),...r([...n].reverse())]}function mu(e){let[t,n,r]=[0,0,0];for(let i of e.segments)t+=i.mass,n+=i.mass*(i.start[0]+i.end[0])/2,r+=i.mass*(i.start[2]+i.end[2])/2;let i=[n/t,r/t],a=pu(e),o={room:1/0,out:[0,0]};a.forEach((e,t)=>{let n=a[(t+1)%a.length],r=Math.hypot(n[0]-e[0],n[1]-e[1])||1,s=fu(e,n,i)/r;s<o.room&&(o={room:s,out:[(n[1]-e[1])/r,-(n[0]-e[0])/r]})});let s=a.length>2&&o.room>=0,c=Math.abs(o.out[1])>Math.abs(o.out[0]);return{com:i,outline:a,room:o.room,stable:s,falls:s?null:c?o.out[1]<0?`L`:`R`:`over`}}var hu={spine:{accepts:`torso`,needs:null},tailBase:{accepts:`tail`,needs:null},hipL:{accepts:`leg`,needs:null},hipR:{accepts:`leg`,needs:null},neckBase:{accepts:`head`,needs:`spine`},shoulderL:{accepts:`arm`,needs:`spine`},shoulderR:{accepts:`arm`,needs:`spine`},nose:{accepts:`spike`,needs:`neckBase`},brow:{accepts:`spike`,needs:`neckBase`},back:{accepts:`spike`,needs:`spine`},tailTip:{accepts:`spike`,needs:`tailBase`},heel:{accepts:`spike`,needs:`hipL`},thumbL:{accepts:`spike`,needs:`shoulderL`},thumbR:{accepts:`spike`,needs:`shoulderR`}},gu={torso:{kind:`torso`},head:{kind:`head`},tail:{kind:`tail`},legA:{kind:`leg`},legB:{kind:`leg`},armA:{kind:`arm`},armB:{kind:`arm`},spikeA:{kind:`spike`},spikeB:{kind:`spike`}},_u=Object.keys(hu).filter(e=>hu[e].accepts!==`spike`),vu=e=>e===`leg`||e===`arm`,yu=class e{#e=new Map;#t;#n={};constructor({anyLimb:e=!1}={}){this.#t=e}static mounted(){let t=new e;for(let e of Object.keys(gu))gu[e].kind!==`spike`&&t.place(e,t.openSockets(e)[0]);return t}static mixed(t,n=[]){let r=new e({anyLimb:!0});for(let[e,n]of Object.entries({spine:`torso`,tailBase:`tail`,neckBase:`head`,...t}))r.place(n,e);return n.forEach((e,t)=>r.place(t?`spikeB`:`spikeA`,e)),r}get placements(){return Object.fromEntries(this.#e)}socketOf(e){for(let[t,n]of this.#e)if(n===e)return t;return null}openSockets(e){let t=gu[e];if(!t)throw Error(`Unknown piece: ${e}`);return this.socketOf(e)?[]:Object.keys(hu).filter(e=>{let{accepts:n}=hu[e],r=this.#r(e);return(n===t.kind||this.#t&&vu(n)&&vu(t.kind))&&r!==void 0&&!this.#e.has(e)&&(!r||this.#e.has(r))})}place(e,t){return this.openSockets(e).includes(t)?(this.#e.set(t,e),this.#t&&this.#i(t),!0):!1}#r(e){return this.#t&&e in fl&&!dl.includes(e)?this.#n[e]:hu[e].needs}#i(e){let t=gu[this.#e.get(e)].kind;if(t===`leg`&&(!this.#n.heel||e===`hipL`&&!this.#e.has(`heel`))&&(this.#n.heel=e),t!==`arm`)return;let[n,r]=e.endsWith(`L`)?[`thumbL`,`thumbR`]:[`thumbR`,`thumbL`];this.#n[this.#n[n]?r:n]=e}get limbs(){if(!this.#t)return null;let e={},t={leg:2,arm:2};for(let n of dl)this.#e.has(n)&&t[e[n]=gu[this.#e.get(n)].kind]--;for(let n of dl){if(e[n])continue;let r=fl[n];t[e[n]=t[r]?r:r===`leg`?`arm`:`leg`]--}let n={...this.#n};n.heel??=dl.find(t=>e[t]===`leg`);for(let t of dl.filter(t=>e[t]===`arm`&&n.thumbL!==t&&n.thumbR!==t)){let e=t.endsWith(`L`)?`thumbL`:`thumbR`;n[n[e]?e===`thumbL`?`thumbR`:`thumbL`:e]=t}let r={...e,...n};return pl(r)?null:r}get whole(){return _u.every(e=>this.#e.has(e))}carries(e){let t=this.socketOf(e);return!!t&&Object.keys(hu).some(e=>this.#r(e)===t&&this.#e.has(e))}remove(e){let t=this.socketOf(e);if(!t)return[];let n=[];for(let e of Object.keys(hu))this.#r(e)===t&&this.#e.has(e)&&n.push(...this.remove(this.#e.get(e)));this.#e.delete(t);for(let e of Object.keys(this.#n))this.#n[e]===t&&delete this.#n[e];return this.#t&&!this.#n.heel&&(this.#n.heel=dl.find(e=>gu[this.#e.get(e)]?.kind===`leg`)),[e,...n]}get spikeSockets(){return tl.filter(e=>this.#e.has(e))}get complete(){return _u.every(e=>this.#e.has(e))&&this.spikeSockets.length>0}},bu={spineA:-5,spineB:-9,neck:-9,skull:-3,tailA:204,tailB:185,tailC:182,femur:335,tibia:205,foot:350,toes:0,humerus:186,forearm:354,hand:0,fingers:0},xu=-58,Su=(e,t)=>((t-e+180)%360+360)%360-180;function Cu(e,t){let n=t*Math.PI/180,[r,i]=[Math.cos(n),Math.sin(n)],[a,,o]=e.segments.find(e=>e.id===`tailB`).start,s=([e,t,n])=>[a+(e-a)*r-(n-o)*i,t,o+(e-a)*i+(n-o)*r];return{...e,segments:e.segments.map(e=>e.id===`tailB`||e.id===`tailC`?{...e,start:s(e.start),end:s(e.end)}:e)}}function wu(e,t,{tailSnaps:n,side:r=null,lows:i=null}){if(e.stance)return ld(e,t,{tailSnaps:n,side:r,lows:i});let a=al(e);return e=>{let r=Sc(Object.fromEntries(_c.map(({id:t})=>[t,a[t]+Su(a[t],bu[t])*e])),t);return n?Cu(r,xu*Math.min(1,e*1.8)):r}}var Tu=93,Eu={spineA:2,spineB:-1,neck:-12,skull:-5,tailA:191,tailB:189,tailC:182},ed={leg:{femur:303,tibia:242,foot:284,toes:312},arm:{humerus:254,forearm:298,hand:284,fingers:304}},td={upper:15,lower:-13},nd={sag:58,bend:40},rd={hip:.867,shoulder:.145},id=Math.PI/180,ad=(e,t)=>Object.fromEntries(t.map(t=>[t,e[t]])),od=(e,t,n)=>Math.min(n,Math.max(t,e));function sd(e){let t=Object.fromEntries(e.segments.map(e=>[e.id,Math.min(e.start[1],e.end[1])-e.radius])),n=dl.map(t=>e.segments.find(e=>e.joint===t));return{...t,spineA:Math.min(t.spineA,...n.map(e=>e.start[1]-e.radius))}}function cd(e,t){let n={...Eu},r=Object.fromEntries(dl.map(e=>[e,0])),i=0;for(let a=0;a<9;a++){let a=e(1,{trunk:n,sag:r}),o=t(a),s=e=>a.segments.find(t=>t.id===e);i=Math.min(o.spineA,o.spineB);let c=(...e)=>Math.min(...e.map(e=>o[e]??1/0))-i,l=(e,t,r)=>{let{start:i,end:a,length:o}=s(e),c=Math.max(.35,Math.hypot(a[0]-i[0],a[2]-i[2])/o),l=Math.asin(od(r/(o*c),-.3,.3))/id;n[e]=od(n[e]+t*l,Eu[e]-nd.bend,Eu[e]+nd.bend)};l(`neck`,-1,c(`neck`,`skull`)),l(`skull`,-1,c(`skull`)-Math.max(0,c(`neck`,`skull`))),l(`tailA`,1,c(`tailB`,`tailC`)),l(`tailB`,1,c(`tailC`)-c(`tailB`,`tailC`));for(let e of dl){let[t,...n]=a.segments.filter(t=>t.joint===e),i=c(...n.map(e=>e.id)),o=Math.max(...n.map(e=>Math.hypot(e.end[1]-t.start[1],e.end[2]-t.start[2])));r[e]=od(r[e]+Math.asin(od(i/o,-.4,.4))/id,-20,nd.sag)}}return{trunk:n,sag:r,low:i}}function ld(e,t,{tailSnaps:n,side:r,lows:i}){let{stance:a}=e,{limbs:o,trunk:s,reach:c,lean:l}=a,u=r===`R`?1:-1,d=r?{trunk:Eu,lean:u*Tu}:{trunk:bu,lean:0};d.reach=Object.fromEntries(dl.map(e=>{let[t,n]=[e.slice(0,-1),o[e]];if(r){let t=e.endsWith(r)?td.lower:td.upper;return[e,Object.fromEntries(Object.entries(ed[n]).map(([e,n])=>[e,n+t]))]}return[e,t===`hip`==(n===`leg`)?ad(bu,Object.keys(c[e])):function(e,t){let n=bl.hip[e];return t<Tl(xl[e])?{...xl[e],...e===`leg`?lu:{}}:tu(e,n,t)}(n,rd[t])]}));let f=e.segments.filter(e=>e.joint===`hip${r}`)[2],p=r?{joint:`hip${r}`,z:f.end[2]}:void 0,m=(e,t,n)=>Object.fromEntries(Object.keys(e).map(r=>[r,e[r]+Su(e[r],t[r])*n])),h=(e,n=d)=>ru({limbs:o,anchor:p,side:r,trunk:m(s,n.trunk,e),reach:Object.fromEntries(dl.map(t=>[t,m(c[t],d.reach[t],e)])),lean:{hip:l.hip+(d.lean-l.hip)*e,shoulder:l.shoulder+(d.lean-l.shoulder)*e},sag:n.sag&&Object.fromEntries(dl.map(t=>[t,u*n.sag[t]*e**4]))},t);if(!r)return e=>n?Cu(h(e),xu*Math.min(1,e*1.8)):h(e);let g=cd(h,typeof i==`function`?i:sd);return e=>function(e,t){let n=([e,n,r])=>[e,n-t,r];return{...e,segments:e.segments.map(e=>({...e,start:n(e.start),end:n(e.end)})),spikes:e.spikes.map(e=>({...e,at:n(e.at)}))}}(h(e,g),g.low*e)}var ud={axis:[`tailC`,`tailB`,`tailA`,`spineA`,`spineB`,`neck`],hind:[`femur`,`tibia`,`foot`],fore:[`humerus`,`forearm`,`hand`]},dd={tailC:.3,tailB:.35,tailA:.4,spineA:.4,spineB:.4,femur:.17,tibia:.09,humerus:.13,forearm:.06},fd={modern:{blends:{hind:.22,fore:.17},haunch:[[.4,-.08,.06,.2],[.44,-.08,0,.17],.75,.22],grain:1,sections:{tailC:[[.3,.012,.118,.07],[.7,.012,.082,.05],[.99,.006,.034,.03]],tailB:[[.3,.004,.228,.138],[.8,.012,.158,.094]],tailA:[[.14,-.1,.5,.35,.1],[.45,-.055,.39,.255,.1],[.8,-.015,.295,.18]],spineA:[[0,-.12,.51,.4,.12],[.35,-.175,.545,.44,.16],[.7,-.325,.675,.525,.16]],spineB:[[0,-.385,.715,.565,.14],[.35,-.345,.665,.525,.1],[.72,-.265,.575,.43,.04]],neck:[[.04,-.18,.49,.33],[.3,-.11,.36,.225],[.6,-.06,.27,.17],[.92,-.03,.215,.15]],femur:[[-.08,-.03,.2,.1,0,-.06],[.2,-.01,.33,.2,0,.035],[.4,0,.305,.2,0,.05],[.7,.01,.215,.155,0,.025],[.96,.02,.155,.128]],tibia:[[.2,-.05,.168,.128],[.5,-.032,.124,.1],[.8,-.008,.1,.09]],foot:[[.08,.012,.094,.09],[.5,.004,.094,.1],[.95,.01,.094,.118]],humerus:[[-.06,.02,.27,.15,0,.02],[.3,.01,.225,.15,0,.03],[.7,-.01,.158,.122,0,.01],[.98,-.03,.132,.108]],forearm:[[.3,.005,.126,.104],[.75,0,.1,.09]],hand:[[.15,-.012,.086,.09,0,.018],[.9,.002,.084,.102,0,.004]]},muscles:[[`femur`,[-.04,.05,-.05],[.74,.1,.05],.22,.11,.6,.18],[`femur`,[.02,-.12,-.07],[.62,-.14,.03],.2,.11,.7,.2],[`tibia`,[.02,-.1,.01],[.52,-.08,.005],.13,.065,.8,.05],[`tailA`,[-.16,-.17,.18],[.75,-.08,.07],.36,.13,.75,.22],[`humerus`,[-.22,.02,.02],[.45,.08,.03],.22,.1,.6,.14],[`humerus`,[-.05,-.14,.01],[.82,-.08,0],.18,.085,.65,.06],[`forearm`,[.02,.035,.012],[.6,.02,0],.115,.07,.85,.04],[`spineB`,[.42,.02,.27],[.88,-.32,.36],.27,.27,.55,.2],[`spineB`,[.55,-.62,.15],[1,-.46,.2],.24,.2,.8,.14],[`neck`,[0,.04,.12],[.95,-.02,.06],.25,.11,.75,.08],[`neck`,[.05,-.25,.1],[.9,-.13,.05],.19,.1,.8,.08]],head:{upper:[[-.04,0,.165,.135],[.12,.022,.178,.156],[.28,.026,.17,.15],[.42,.028,.15,.13],[.57,.028,.136,.107],[.71,.024,.124,.09],[.81,.012,.117,.08],[.88,0,.107,.072],[.94,-.03,.079,.058],[.98,-.06,.051,.05],[1.008,-.084,.029,.045]],bill:{upper:[[.996,-.092,.042,.026],[.88,-.078,.05,.028]],lower:[[.95,-.146,.031,.024],[.84,-.15,.04,.024]]},lower:[[.04,-.12,.088,.125],[.2,-.138,.082,.142],[.35,-.145,.072,.128],[.5,-.152,.063,.11],[.65,-.154,.058,.094],[.78,-.155,.052,.08],[.88,-.152,.044,.064],[.94,-.147,.034,.045]],pads:[[[.1,-.06,.075],[.5,-.075,.058],.082,.06,1,.06],[[.45,-.065,.06],[.93,-.055,.044],.062,.046,1,.03],[[.19,.15,.1],[.42,.135,.092],.032,.02,1,.035],[[.78,.045,.042],[.88,.035,.044],.042,.034,1,.035]],throat:[[.7,-.14],[.12,-.14],.155,.1,.8,.09],lips:.01,mouthFrom:.5},eye:{along:.325,up:.068,radius:.043},nostril:{along:.895,up:.034,radius:.027},toes:{pad:[[-.14,.03,.09,.07],[.3,.014,.08,.06],[.62,.002,.062,.054],[.82,-.004,.05,.05]],claw:[[.72,0,.049,.046],[.96,-.006,.043,.043],[1.18,-.02,.022,.03]],splay:.03},fingers:{pad:[[-.1,0,.076,.045],[.3,.008,.074,.043],[.7,0,.058,.037]],claw:[[.6,0,.053,.0365],[.95,-.006,.046,.0345],[1.22,-.016,.024,.027]],splay:.004},mitten:[[-.12,-.002,.078,.102],[.2,.008,.08,.11],[.6,0,.06,.104]]},statue:{blends:{hind:.26,fore:.2},haunch:[[.42,-.14,.12,.33],[.46,-.06,.06,.27],.85,.28],grain:1.24,sections:{tailC:[[.3,0,.135,.105],[.7,.008,.094,.078],[.99,.006,.042,.042]],tailB:[[.08,-.03,.31,.25],[.35,-.01,.27,.215],[.8,0,.195,.155]],tailA:[[.16,-.24,.65,.56,.1],[.45,-.15,.51,.42,.1],[.8,-.07,.39,.31]],spineA:[[0,-.35,.755,.72,.14],[.4,-.47,.85,.89,.2],[.8,-.57,.925,1,.22]],spineB:[[.1,-.595,.925,1.02,.2],[.5,-.535,.86,.93,.14],[.85,-.43,.76,.76,.1]],neck:[[.12,-.34,.67,.57,.1],[.38,-.26,.54,.43,.14],[.65,-.2,.43,.335,.14],[.92,-.12,.315,.25,.1]],femur:[[-.08,0,.26,.16,0,-.04],[.3,0,.4,.3,0,.11],[.7,0,.35,.285,0,.13],[1,.02,.305,.265,0,.12]],tibia:[[.35,0,.265,.25,0,.1],[.75,.06,.205,.225,0,.08]],foot:[[.1,.07,.165,.215,0,.06],[.6,.04,.19,.225,0,.05],[1,0,.18,.21,0,.04]],humerus:[[-.08,.02,.44,.28,0,.12],[.35,0,.36,.28,0,.16],[.75,-.01,.3,.255,0,.16],[1,-.03,.275,.24,0,.15]],forearm:[[.4,0,.24,.215,0,.13],[.8,-.01,.2,.195,0,.125]],hand:[[.2,-.05,.16,.185,0,.115],[.9,-.03,.145,.185,0,.08]]},muscles:[[`foot`,[.62,-.05,.05],[.9,-.13,.03],.15,.15,1.15,.1],[`spineB`,[.3,-.2,.5],[.95,-.5,.42],.36,.34,.8,.16],[`neck`,[.2,-.62,0],[.8,-.36,0],.2,.16,.5,.12],[`tailA`,[-.16,-.27,.3],[.75,-.12,.12],.5,.22,.95,.26]],head:{upper:[[-.06,-.01,.2,.18],[.12,.01,.205,.2],[.28,.018,.2,.19],[.45,.018,.176,.16],[.62,.016,.155,.136],[.8,.008,.136,.118],[.9,-.014,.111,.096],[.965,-.046,.074,.076],[1.008,-.072,.044,.062]],bill:{upper:[[.995,-.079,.062,.034],[.86,-.066,.076,.036]],lower:[[.975,-.132,.046,.03],[.84,-.146,.062,.03]]},lower:[[0,-.15,.115,.165],[.2,-.17,.105,.18],[.42,-.172,.086,.158],[.62,-.168,.07,.132],[.8,-.153,.062,.11],[.91,-.138,.052,.088],[.965,-.131,.042,.064]],pads:[[[.02,-.09,.12],[.36,-.08,.08],.105,.08,1,.06],[[.36,-.08,.082],[.95,-.055,.045],.072,.055,1,.03],[[.2,.17,.115],[.46,.145,.105],.05,.028,1,.03]],throat:[[.6,-.3],[.2,-.2],.2,.14,.8,.12],lips:.015,mouthFrom:.3},eye:{along:.325,up:.07,radius:.05},nostril:{along:.9,up:.04,radius:.027},toes:{pad:[[-.2,.03,.14,.09],[.4,.015,.115,.086],[.8,-.005,.082,.078]],claw:[[.72,-.005,.075,.062],[1.02,-.015,.06,.054],[1.24,-.03,.03,.036]],splay:.05},fingers:{pad:[[-.12,-.012,.088,.07],[.3,-.004,.086,.07],[.8,0,.072,.064]],claw:[[.6,0,.068,.05],[1.1,-.01,.055,.045],[1.45,-.028,.028,.03]],splay:.045},crest:{from:1.2,to:8.3,height:.075,width:.08,pitch:.22},lying:{hind:.55,fore:.8,joints:{femur:[[0,-.02,.2],[.12,.16,.62]],tibia:[[.12,.16,.62],[.42,.1,.72]],foot:[[.42,.1,.72],[.5,.1,.78]],toes:[[.5,.1,.78],[.5,.06,.8]],humerus:[[.02,.44,.14],[.18,.24,.56]],forearm:[[.18,.24,.56],[.4,.12,.7]],hand:[[.4,.12,.7],[.44,.08,.74]],fingers:[[.44,.08,.74],[.44,.05,.78]]},folds:[[`spineB`,[.5,.2,.06],[.4,.02,.12],[.24,-.2,.16],[.1,-.5,.17],[.02,-.78,.15]],[`spineA`,[.66,.14,.07],[.76,-.12,.15],[.86,-.42,.17],[.92,-.75,.15]]]}},upright:{blends:{hind:.2,fore:.1},haunch:[[.34,-.06,.06,.18],[.42,-.07,0,.15],.75,.2],grain:1.02,sections:{tailC:[[.3,.01,.105,.07],[.7,.01,.076,.05],[.99,.006,.033,.03]],tailB:[[.08,0,.27,.19],[.3,.005,.228,.155],[.8,.012,.155,.096]],tailA:[[.16,-.06,.46,.36],[.45,-.03,.375,.275],[.8,0,.3,.2]],spineA:[[0,-.12,.5,.38,.1],[.35,-.24,.62,.44,.2],[.7,-.33,.71,.49,.2]],spineB:[[0,-.365,.69,.495,.14],[.35,-.32,.635,.46,.08],[.72,-.25,.56,.395,0]],neck:[[.03,-.13,.41,.28],[.24,-.055,.265,.185],[.5,-.012,.182,.138],[.78,0,.152,.12],[.95,-.01,.155,.122]],femur:[[-.08,-.02,.22,.1,0,-.06],[.2,0,.35,.18,0,0],[.4,.01,.32,.18],[.7,.02,.21,.14],[.96,.02,.142,.115]],tibia:[[.22,-.045,.15,.112],[.5,-.03,.106,.09],[.8,-.006,.094,.09]],foot:[[.08,.008,.09,.09],[.5,0,.084,.084],[.95,.01,.088,.102]],humerus:[[-.06,.02,.2,.115],[.3,.01,.16,.108],[.7,-.005,.112,.09],[.98,-.02,.1,.086]],forearm:[[.3,0,.094,.078],[.75,0,.076,.07]],hand:[[.15,-.006,.078,.078,0,.006],[.9,0,.07,.086]]},muscles:[[`femur`,[-.04,.06,-.06],[.72,.11,.03],.22,.09,.6,.16],[`femur`,[.02,-.12,-.07],[.62,-.13,.02],.2,.09,.65,.16],[`tibia`,[.02,-.09,.01],[.5,-.07,.005],.11,.05,.8,.05],[`tailA`,[-.14,-.15,.18],[.75,-.05,.07],.32,.12,.78,.18],[`humerus`,[-.2,.05,.01],[.4,.05,.02],.15,.07,.6,.07],[`humerus`,[-.05,-.1,0],[.75,-.05,0],.13,.06,.65,.05],[`spineB`,[.42,0,.26],[.9,-.36,.34],.21,.19,.5,.12],[`spineB`,[.6,-.6,.12],[1,-.46,.16],.2,.17,.8,.12],[`neck`,[0,.03,.1],[.9,0,.045],.19,.075,.75,.06]],head:{upper:[[-.04,0,.155,.125],[.12,.02,.174,.147],[.28,.026,.165,.14],[.42,.026,.147,.12],[.57,.026,.132,.098],[.71,.022,.12,.082],[.81,.01,.113,.073],[.88,-.002,.103,.066],[.94,-.032,.075,.054],[.98,-.061,.049,.046],[1.008,-.084,.028,.041]],bill:{upper:[[.996,-.092,.037,.024],[.88,-.078,.045,.027]],lower:[[.95,-.145,.028,.022],[.84,-.149,.036,.022]]},lower:[[.04,-.12,.083,.12],[.2,-.136,.077,.136],[.35,-.144,.068,.122],[.5,-.15,.06,.104],[.65,-.153,.055,.088],[.78,-.154,.049,.074],[.88,-.151,.041,.058],[.94,-.146,.031,.041]],pads:[[[.1,-.06,.07],[.5,-.075,.054],.076,.055,1,.05],[[.45,-.065,.055],[.93,-.055,.04],.056,.045,1,.025],[[.19,.152,.098],[.42,.135,.088],.032,.018,1,.03],[[.78,.04,.036],[.88,.03,.038],.04,.032,1,.035]],throat:[[.86,-.05],[.1,-.1],.13,.1,.85,.07],lips:.01,mouthFrom:.42},eye:{along:.325,up:.068,radius:.043},nostril:{along:.895,up:.031,radius:.025},toes:{pad:[[-.12,.02,.082,.064],[.3,.012,.07,.053],[.62,.002,.056,.05],[.8,-.002,.046,.045]],claw:[[.7,0,.046,.044],[.96,-.004,.04,.041],[1.28,-.022,.012,.014]],splay:.024},fingers:{pad:[[-.12,.004,.062,.04],[.25,.005,.046,.034],[.8,0,.034,.033]],claw:[[.75,0,.032,.032],[.97,-.002,.031,.031],[1.35,-.02,.01,.011]],splay:.012}}},pd=.09,md=-.04,hd=-.09,gd=.03,_d={hind:.42,fore:.5,rounding:[.75,.26],buried:[.005,.1],rounds:3,looks:3,angles:[0,.7],spread:10},vd=.028,yd=.036,bd=.016;function xd(e,t,{ra:n,rb:r,wa:i=1,wb:a=i,pa:o=0,pb:s=o,qa:c=0,qb:l=c,sa:u=0,sb:d=u,flip:f=1}){let[p,m,h]=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],g=Math.hypot(p,m)||1;return{ax:e[0],ay:e[1],az:e[2],ex:p,ey:m,ez:h,inverse:1/(p*p+m*m+h*h||1),ux:-m/g*f,uy:p/g*f,ra:n,dr:r-n,wa:i,dw:a-i,pa:o,dp:s-o,heavy:o!==0||s!==0,qa:c,dq:l-c,sa:u,ds:d-u,size:Math.max(n*Math.max(1,i),r*Math.max(1,a))}}function Sd(e,t){let n=e.slice(1).map((t,n)=>Math.hypot(t[0]-e[n][0],t[1]-e[n][1],t[2]-e[n][2])||1e-6),r=(t,r)=>(e[t+1][r]-e[t][r])/n[t],i=(t,i)=>t===0?r(0,i):t===e.length-1?r(t-1,i):(r(t-1,i)*n[t]+r(t,i)*n[t-1])/(n[t]+n[t-1]),a=[e[0]];for(let r=0;r<n.length;r++){let o=Math.max(1,Math.ceil(n[r]/t));for(let t=1;t<=o;t++){let s=t/o,[c,l]=[s*s,s*s*s];a.push(e[r].map((t,a)=>(2*l-3*c+1)*t+(l-2*c+s)*n[r]*i(r,a)+(3*c-2*l)*e[r+1][a]+(l-c)*n[r]*i(r+1,a)))}}return a}var Cd=e=>e<=0?0:e>=1?1:e*e*(3-2*e),wd=e=>Math.sign(e.start[2]);function Td(e,t,n,r=0){let[i,a]=[(e.end[0]-e.start[0])/e.length,(e.end[1]-e.start[1])/e.length],o=e.bone.startsWith(`tail`)?-1:1,s=t*e.length;return[e.start[0]+i*s-a*n*o,e.start[1]+a*s+i*n*o,e.start[2]+(e.end[2]-e.start[2])*t+r*(wd(e)||1)]}function Ed(e,t,n){let r=[],i=[],a=0;e.forEach(({segment:n},o)=>{let s=n.bone.startsWith(`tail`),c=s?[...t[n.bone]].reverse():t[n.bone];for(let[e,t,i,o,l=0,u=0]of c)r.push([...Td(n,e,t,u),i,o,l,a+(s?1-e:e)*n.length]);a+=n.length,o<e.length-1&&i.push([a,dd[n.bone]??.1])});let o=Sd(r,.11),s=e=>i.reduce((t,[n,r])=>t+Cd((e-n)/(2*r)+.5),0);return{pieces:o.slice(1).map((e,t)=>{let n=o[t];return xd(n,e,{ra:n[3],rb:e[3],wa:n[4]/n[3],wb:e[4]/e[3],pa:n[5],pb:e[5],sa:n[6],sb:e[6],qa:s(n[6]),qb:s(e[6])})}),blend:n,segments:e.map(e=>e.index)}}function ef(e,t,n,r,i={}){let a=Sd(n.map(([t,n,r,i,a=0,o=0])=>[...Td(e,t,n,o),r,i,a]),.07);return{pieces:a.slice(1).map((e,t)=>xd(a[t],e,{ra:a[t][3],rb:e[3],wa:a[t][4]/a[t][3],wb:e[4]/e[3],pa:a[t][5],pb:e[5]})),blend:r,segments:[t],...i}}var tf=(e,t,n,r,i,a,o,s)=>({pieces:[xd(t,n,{ra:r,rb:i,wa:a})],blend:o,segments:[e],...s});function nf(e,t,{pad:n,claw:r,splay:i}){let[a,o]=[(e.end[0]-e.start[0])/e.length,(e.end[1]-e.start[1])/e.length];return[0,1,2].flatMap(s=>{let{spread:c,reach:l}=vc(s,3,e.length),u=([t,n,r,s])=>{let u=l*t*Math.cos(c),d=Math.sign(c)*i*Cd(t*2)*(1-.8*Cd((t-.6)*2.5)),f=e.start[2]+(e.end[2]-e.start[2])*u/e.length+c*e.radius*1.4+l*t*Math.sin(c)+d;return[e.start[0]+a*u-o*n,e.start[1]+o*u+a*n,f,r,s]},d=(e,n,r)=>{let i=Sd(e.map(u),.1);return{pieces:i.slice(1).map((e,t)=>xd(i[t],e,{ra:i[t][3],rb:e[3],wa:i[t][4]/i[t][3],wb:e[4]/e[3]})),blend:n,segments:[t],...r}};return[d(n,.018),d(r,.006,{claw:!0})]})}function rf(e,t,n,r,i=.4){let[a,o]=[0,i];for(let i=0;i<22;i++){let i=(a+o)/2,[s,c,l]=Td(t,n,r,i);hf(e,s,c,l)<0?a=i:o=i}return a}function af(e,t,n,r,i){let{head:a,eye:o,nostril:s}=i,c=[ef(e,t,a.upper,pd)],l=e=>[e(-1),e(1)],u=([[n,r,i,a],[o,s,c,u]],d,f)=>[tf(t,Td(e,n,r,-i),Td(e,n,r,i),a,a,1,d,f),...l(l=>tf(t,Td(e,n,r,i*l),Td(e,o,s,c*l),a,u,1,d,f))];c.push(...u(a.bill.upper,.03)),c.push(ef(e,t,a.lower,a.lips,{jaw:!0}),...u(a.bill.lower,a.lips,{jaw:!0}));for(let[n,r,i,o,s,u]of a.pads)c.push(...l(a=>tf(t,Td(e,n[0],n[1],n[2]*a),Td(e,r[0],r[1],r[2]*a),i,o,s,u)));let[d,f,p,m,h,g]=a.throat,_=tf(r,Td(n,...d),Td(e,...f),p,m,h,g);Object.assign(_.pieces[0],{dq:1}),c.push({..._,segments:[r,t]});let v=rf(c,e,o.along,o.up)-o.radius*.95;c.push(...l(n=>tf(t,Td(e,o.along-.02,o.up,v*n),Td(e,o.along+.02,o.up,v*n),o.radius*1.42,o.radius*1.42,1,.05)));let y=rf(c,e,s.along,s.up)+s.radius*.3;return c.push(...l(n=>tf(t,Td(e,s.along-s.radius*.7,s.up-s.radius*.4,y*n),Td(e,s.along+s.radius*.7,s.up+s.radius*.4,y*n),s.radius,s.radius,1,.012,{cut:!0}))),c}var of=({limbs:e},t)=>e?[`hip`,`shoulder`].map(e=>e+(t<0?`L`:`R`)).map(t=>[...e[t]===`leg`?[`hind`,`toes`]:[`fore`,`fingers`],t]):[[`hind`,`toes`],[`fore`,`fingers`]];function sf(e,t=`modern`,{lying:n=!1}={}){let r=fd[t],{hind:i,fore:a}={..._d,...r.lying},o=e=>n?ud.fore.includes(e)?a:ud.hind.includes(e)?i:1:1,s=e.segments.map((e,t)=>({segment:e,index:t})),c=(e,t=0,n=null)=>s.find(({segment:r})=>r.bone===e&&(n?r.joint===n:wd(r)===t)),l=(e,t,n)=>r.muscles.filter(([t])=>t===e).flatMap(([,r,i,a,s,l,u])=>{let{segment:d,index:f}=c(e,t,n);return(t||!r[2]&&!i[2]?[1]:[-1,1]).map(t=>tf(f,Td(d,r[0],r[1],r[2]*t),Td(d,i[0],i[1],i[2]*t),a,s,l,u*o(e)))}),u=[{...Ed(ud.axis.map(e=>c(e)),r.sections,0),bed:hd}],d=[];for(let e of ud.axis)u.push(...l(e,0));if(r.crest&&(u[0].crest=r.crest),n&&r.lying){let e=[...u];for(let[t,...n]of r.lying.folds){let{segment:r,index:i}=c(t),a=n.map(([t,n,i])=>[t,n,i,i,0,rf(e,r,t,n,1.6)+i*.45]);for(let e of[-1,1])u.push(ef(r,i,a.map(t=>[...t.slice(0,5),t[5]*e]),.12,{cut:!0}))}}for(let t of[-1,1])for(let[n,i,a]of of(e,t)){u.push(Ed(ud[n].map(e=>c(e,t,a)),r.sections,r.blends[n]*o(ud[n][0])));for(let e of ud[n])u.push(...l(e,t,a));if(n===`hind`&&!a?.startsWith(`shoulder`)){let[e,n,i,s]=r.haunch,[l,d]=[c(`tailA`),c(`femur`,t,a)],f=tf(l.index,Td(l.segment,e[0],e[1],e[2]*t),Td(d.segment,...n),e[3],n[3],i,s*o(`femur`),{segments:[l.index,d.index]});f.pieces[0].dq=1,u.push(f)}let{segment:e,index:s}=c(i,t,a);i===`fingers`&&r.mitten&&d.push(ef(e,s,r.mitten,.03)),d.push(...nf(e,s,r[i]))}let f=c(`skull`),p=c(`neck`);u.push(...af(f.segment,f.index,p.segment,p.index,r));for(let t of lf(e))u.push(...df(t,s));if(n)for(let e of u)e.lying=!0;return[...u,...d]}var cf=e=>e.bone.startsWith(`spike`);function lf(e){let t=e.segments.filter(cf).map(e=>({id:e.id,at:e.start,direction:e.end.map((t,n)=>t-e.start[n])}));return(t.length?t:e.spikes??[]).map(({id:e,at:t,direction:n})=>{let r=Math.hypot(...n);return{id:e,at:t,direction:n.map(e=>e/r)}})}function uf({at:e},t){let n=null;return t.forEach((t,r)=>{if(cf(t))return;let i=Math.min(1,Math.max(0,e.reduce((e,n,r)=>e+(n-t.start[r])*(t.end[r]-t.start[r]),0)/t.length**2)),a=Math.hypot(...e.map((e,n)=>e-t.start[n]-(t.end[n]-t.start[n])*i))-t.radius;(!n||a<n.d)&&(n={d:a,index:r})}),n.index}function df({at:e,direction:t},n){let r=n=>e.map((e,r)=>e+t[r]*n),i=uf({at:e},n.map(e=>e.segment)),a=(e,n)=>({x:e*t[0],y:e*t[1],z:e*t[2],c:e*r(n).reduce((e,n,r)=>e+n*t[r],0)}),o=yc.radius,s=o*(n.find(e=>e.index===i).segment.radius<o?1.05:1.62);return[tf(i,r(vd),r(yc.length),o*1.75,o*3.3,1,.045,{cut:!0,plane:a(-1,vd)}),tf(i,r(-.05),r(yd),s,o*1.24,1,.035,{plane:a(1,yd)})]}var ff=0;function pf(e,t,n,r){let i=t-e.ax,a=n-e.ay,o=r-e.az,s=(i*e.ex+a*e.ey+o*e.ez)*e.inverse;ff=s=s<0?0:s>1?1:s;let c=i-e.ex*s,l=a-e.ey*s,u=e.ra+e.dr*s,d=e.wa+e.dw*s;if(e.heavy){let t=(c*e.ux+l*e.uy)/u;d*=1-(e.pa+e.dp*s)*(t<-1?-1:t>1?1:t)}let f=(o-e.ez*s)/d,p=c*c+l*l,m=Math.sqrt(p+f*f);return m<1e-6?d<1?-u*d:-u:(m-u)*m/Math.sqrt(p+f*f/(d*d))}function mf(e,t,n,r){let{pieces:i,crest:a}=e,o=1/0,s=0,c=0;for(let e=0;e<i.length;e++){let a=i[e],l=pf(a,t,n,r);l<o&&(o=l,c=a.ra+a.dr*ff,s=(t-a.ax)*a.ux+(n-a.ay)*a.uy>0?a.sa+a.ds*ff:-1)}if(a&&s>a.from&&s<a.to&&r<a.width&&r>-a.width){let e=Math.abs((s/a.pitch%1+1)%1-.5)*2,t=Math.min(1,(s-a.from)*2,(a.to-s)*2);o-=a.height*t*(.35+.65*Math.sqrt(1-e))*(1-(r/a.width)**2)**2}if(e.plane){let{x:i,y:a,z:s,c}=e.plane,l=i*t+a*n+s*r-c,u=bd-Math.abs(o-l);o=(o>l?o:l)+(u>0?u*u*.25/bd:0)}let l=(e.bed??md)-n,u=e.lying?Math.min(_d.rounding[1],c*_d.rounding[0]):gd,d=u-Math.abs(o-l);return(o>l?o:l)+(d>0?d*d*.25/u:0)}function hf(e,t,n,r){let i=1/0;for(let a=0;a<e.length;a++){let o=e[a],s=mf(o,t,n,r),{blend:c}=o;if(o.cut){let e=i+s,t=e<0?c+e:c-e;i=(i>-s?i:-s)+(t>0?t*t*.25/c:0)}else if(i===1/0)i=s;else{let e=i<s?c-s+i:c-i+s;i=(i<s?i:s)-(e>0?e*e*.25/c:0)}}return i}var gf=1.2;function _f(e,t,n,r,i,a){let o=i*gf,s=1/0,c=[];for(let{pieces:i,cut:a}of e)for(let e of i){let i=pf(e,t,n,r);!a&&i<s&&(s=i),c.push(i)}let l=[],u=0;for(let t of e){let e=Math.min(s+o,a)+o+t.blend+(t.crest?.height??0),n=[];for(let r of t.pieces)c[u++]<e&&n.push(r);n.length&&l.push(n.length===t.pieces.length?t:{...t,pieces:n})}return l}function vf(e,t=`modern`){let{eye:n,nostril:r,head:i}=fd[t],a=e.segments.find(e=>e.bone===`skull`),[o,s,c]=Td(a,.5,0),l=_f(sf(e,t).filter(e=>!e.cut),o,s,c,.6,.6),u=l.filter(e=>e.jaw),d=l.filter(e=>!e.jaw),f=[];for(let e=i.mouthFrom;e<1;e+=.06){let[t,n]=[-.02,-.2];for(let r=0;r<18;r++){let r=(t+n)/2,[i,o,s]=Td(a,e,r,rf(l,a,e,r));hf(d,i,o,s)<hf(u,i,o,s)?t=r:n=r}f.push([e,t])}let[p,m,h]=Td(a,n.along,n.up,.15),g=_f(l,p,m,h,.2,.4);return{...n,out:rf(l,a,n.along,n.up),skin:yf(g,a,n),nostril:r,lips:f}}function yf(e,t,{along:n,up:r,radius:i}){let a=i*4.4/8,o=Array.from({length:81},(o,s)=>rf(e,t,n+(s%9*a-i*2.2)/t.length,r+Math.floor(s/9)*a-i*2.2)),s=(e,t,n,r,i)=>t+.5*i*(n-e+i*(2*e-5*t+4*n-r+i*(3*(t-n)+r-e)));return(e,t)=>{let[n,r]=[e,t].map(e=>Math.min(7.9990000000000006,Math.max(0,(e+i*2.2)/a))),[c,l]=[Math.floor(n),Math.floor(r)],u=(e,t)=>o[Math.min(8,Math.max(0,c+e))+9*Math.min(8,Math.max(0,l+t))],[d,f,p,m]=[-1,0,1,2].map(e=>s(u(-1,e),u(0,e),u(1,e),u(2,e),n-c));return s(d,f,p,m,r-l)}}function bf(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new St;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=xf(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=xf(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function xf(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?ne:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new dt(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var Sf=new Float64Array(1),Cf=new Int32Array(Sf.buffer);function wf(e,t=1e-4){t=Math.max(t,2**-52);let n=e.getIndex(),r=Object.values(e.attributes),i=0;for(let e of r)i+=e.itemSize;let a=r.length>0?r[0].count:0,o=n?n.count:a,s=t*.5,c=10**Math.log10(1/t),l=s*c,u=new Float64Array(a*i),d=0;for(let e of r){let t=e.itemSize;for(let n=0;n<a;n++)for(let r=0;r<t;r++){let t=Math.trunc(e.getComponent(n,r)*c+l)+0;u[n*i+d+r]=t===t?t:.5}d+=t}let f=1;for(;f<a*2;)f<<=1;let p=f-1,m=new Uint32Array(f).fill(0xffffffff),h=new Uint32Array(a).fill(0xffffffff),g=new Uint32Array(a),_=new Uint32Array(o),v=0;for(let e=0;e<o;e++){let t=n?n.getX(e):e,r=h[t];if(r===0xffffffff){let e=t*i,n=-0x7ee3623b;for(let t=0;t<i;t++)Sf[0]=u[e+t],n^=Cf[0]^Cf[1],n=Math.imul(n,0x9e3779b1),n^=n>>>16;n=Math.imul(n,0x85ebca6b),n^=n>>>13,n=Math.imul(n,0xc2b2ae35),n^=n>>>16;let a=n&p;for(;;){let n=m[a];if(n===0xffffffff){g[v]=t,r=v++,m[a]=t;break}let o=n*i,s=!0;for(let t=0;t<i;t++)if(u[o+t]!==u[e+t]){s=!1;break}if(s){r=h[n];break}a=a+1&p}h[t]=r}_[e]=r}let y=g.subarray(0,v),b=new Map,x=e.clone();for(let t in e.attributes)x.setAttribute(t,Ef(e.attributes[t],y,b));for(let t in e.morphAttributes)x.morphAttributes[t]=e.morphAttributes[t].map(e=>Ef(e,y,b));return x.setIndex(v>65535?new Se(_.buffer,1):new xt(_,1)),x}function Tf(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function Ef(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];(o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute)).setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}var ep=[.45,.92];function tp(e){let t=Math.min(1,Math.max(0,(e-ep[0])/(ep[1]-ep[0])));return 1-t*t*(3-2*t)}function np(e,t){let n=new ae({colorWrite:!1,transparent:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2});return n.onBeforeCompile=n=>{t(n),n.uniforms.uFading=e,n.fragmentShader=`uniform float uFading;
${n.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
      if (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) < smoothstep(${ep[0].toFixed(2)}, ${ep[1].toFixed(2)}, uFading)) discard;`)}`},n}function rp(e,t){let n=new Uint32Array(t+1);for(let t=0;t<e.length;t++)n[e[t]+1]++;for(let e=0;e<t;e++)n[e+1]+=n[e];let r=new Uint32Array(e.length),i=n.slice();for(let t=0;t<e.length;t++)r[i[e[t]]++]=t;return{start:n,items:r}}function ip(e){let t=e.length/3,n=2**Math.ceil(Math.log2(t*2+1)),r=new Int32Array(n).fill(-1),i=Int32Array.from(e,e=>Math.round(e*2e4)),a=new Uint32Array(t),o=[];for(let e=0;e<t;e++){let[t,s,c]=[i[e*3],i[e*3+1],i[e*3+2]],l=(Math.imul(t,73856093)^Math.imul(s,19349663)^Math.imul(c,83492791))&n-1;for(;;l=l+1&n-1){let n=r[l];if(n<0){r[l]=a[e]=o.length,o.push(e);break}let u=o[n]*3;if(i[u]===t&&i[u+1]===s&&i[u+2]===c){a[e]=n;break}}}let s=new Float64Array(o.length*3);return o.forEach((t,n)=>s.set(e.subarray(t*3,t*3+3),n*3)),{pointOf:a,at:s,points:o.length}}var ap=11;function op({position:e,normal:t,index:n,keep:r=.3,error:i=.012}){let{pointOf:a,at:o,points:s}=ip(e),c=rp(a,s),l=Uint32Array.from(n),u=[0,0,0],d=(e,t,n)=>{let[r,i,a]=[o[e*3],o[e*3+1],o[e*3+2]],[s,c,l]=[o[t*3]-r,o[t*3+1]-i,o[t*3+2]-a],[d,f,p]=[o[n*3]-r,o[n*3+1]-i,o[n*3+2]-a];return u[0]=c*p-l*f,u[1]=l*d-s*p,u[2]=s*f-c*d,Math.sqrt(u[0]*u[0]+u[1]*u[1]+u[2]*u[2])},f=new Float64Array(s*ap),p=(e,t,n,r,i)=>{let a=-(t*o[e*3]+n*o[e*3+1]+r*o[e*3+2]),s=e*ap;f[s]+=i*t*t,f[s+1]+=i*t*n,f[s+2]+=i*t*r,f[s+3]+=i*t*a,f[s+4]+=i*n*n,f[s+5]+=i*n*r,f[s+6]+=i*n*a,f[s+7]+=i*r*r,f[s+8]+=i*r*a,f[s+9]+=i*a*a,f[s+10]+=i},m=(e,t,n)=>{let[r,i,a]=[o[n*3],o[n*3+1],o[n*3+2]],[s,c]=[e*ap,t*ap],l=e=>f[s+e]+f[c+e];return Math.max(0,r*(r*l(0)+2*(i*l(1)+a*l(2)+l(3)))+i*(i*l(4)+2*(a*l(5)+l(6)))+a*(a*l(7)+2*l(8))+l(9))/(l(10)||1)},h=new Set;for(let e=0;e<l.length;e+=3)for(let t=0;t<3;t++)h.add(a[l[e+t]]*s+a[l[e+(t+1)%3]]);let g=new Uint8Array(s);for(let e=0;e<l.length;e+=3){let t=[a[l[e]],a[l[e+1]],a[l[e+2]]],n=d(...t);if(!n)continue;let[r,i,c]=[u[0]/n,u[1]/n,u[2]/n];for(let e of t)p(e,r,i,c,n);for(let e=0;e<3;e++){let[a,l]=[t[e],t[(e+1)%3]];if(h.has(l*s+a))continue;g[a]=g[l]=1;let[u,d,f]=[o[l*3]-o[a*3],o[l*3+1]-o[a*3+1],o[l*3+2]-o[a*3+2]],m=Math.sqrt(u*u+d*d+f*f)||1;for(let e of[a,l])p(e,(d*c-f*i)/m,(f*r-u*c)/m,(u*i-d*r)/m,n*4)}}let _=n.length*r,v=new Uint8Array(s),y=new Int32Array(s);for(;l.length>_;){let e=rp(l.map(e=>a[e]),s),[n,r,o]=[[],[],[]];for(let e=0;e<l.length;e+=3)for(let t=0;t<3;t++){let s=a[l[e+t]],c=a[l[e+(t+1)%3]];if(s>c&&!(g[s]&&g[c]))continue;let[u,d]=[m(s,c,c),m(s,c,s)],f=Math.min(u,d);f>i*i||(n.push(u<=d?s:c),r.push(u<=d?c:s),o.push(f))}let p=Uint32Array.from(o.keys()).sort((e,t)=>o[e]-o[t]);v.fill(0),y.fill(-1);let h=l.length-_,b=0;for(let t=0;t<p.length&&h>0;t++){let[i,o]=[n[p[t]],r[p[t]]];if(v[i]||v[o])continue;let s=!1,c=0;for(let t=e.start[i];t<e.start[i+1]&&!s;t++){let n=e.items[t]-e.items[t]%3,[r,f,p]=[a[l[n]],a[l[n+1]],a[l[n+2]]];if(r===o||f===o||p===o){c++;continue}let m=d(r,f,p),[h,g,_]=u,v=d(r===i?o:r,f===i?o:f,p===i?o:p);s=h*u[0]+g*u[1]+_*u[2]<.25*m*v}if(!s){y[i]=o,b++,v[o]=1;for(let t=e.start[i];t<e.start[i+1];t++){let n=e.items[t]-e.items[t]%3;for(let e=0;e<3;e++)v[a[l[n+e]]]=1}for(let e=0;e<ap;e++)f[o*ap+e]+=f[i*ap+e];h-=c*3}}if(!b)break;let x=e=>{let n=y[a[e]];if(n<0)return e;let r=0,i=-1/0;for(let a=c.start[n];a<c.start[n+1];a++){let n=c.items[a],o=t[e*3]*t[n*3]+t[e*3+1]*t[n*3+1]+t[e*3+2]*t[n*3+2];o>i&&([r,i]=[n,o])}return r},S=0;for(let e=0;e<l.length;e+=3){let[t,n,r]=[x(l[e]),x(l[e+1]),x(l[e+2])];a[t]!==a[n]&&a[n]!==a[r]&&a[r]!==a[t]&&(l[S++]=t,l[S++]=n,l[S++]=r)}l=l.slice(0,S)}return l}function sp({index:e,...t},n){let r=t.position.length/3,i=new Int32Array(r).fill(-1),a=[];for(let e of n)i[e]<0&&(i[e]=a.push(e)-1);return{...Object.fromEntries(Object.entries(t).map(([e,t])=>{let n=t.length/r,i=new t.constructor(a.length*n);return a.forEach((e,r)=>{for(let a=0;a<n;a++)i[r*n+a]=t[e*n+a]}),[e,i]})),index:n.map(e=>i[e])}}var cp=`simplify`;function lp(e){return new Promise((t,n)=>{let r=new Worker(new URL(new URL(`simplify-CfsLxZwn.js`,import.meta.url).href,``+import.meta.url),{type:`module`,name:cp});r.onmessage=({data:e})=>{r.terminate(),t(e)},r.onerror=e=>{r.terminate(),n(Error(e.message||`The shapes could not be simplified`))},r.postMessage(e)})}typeof document>`u`&&globalThis.name===cp&&(onmessage=({data:e})=>{let t=e.map(op);postMessage(t,t.map(e=>e.buffer))});var up=Math.PI/180,dp=(e,t,n)=>e+(t-e)*n,fp=(e,t,n)=>Math.min(n,Math.max(t,e)),K=(e,t,n)=>{let r=fp((n-e)/(t-e),0,1);return r*r*(3-2*r)},pp=(e,t)=>Math.exp(-((e/t)**2)),mp=(e,t,n)=>{if(e-t>=n)return t;if(t-e>=n)return e;let r=n-Math.abs(e-t);return Math.min(e,t)-r*r*.25/n},hp=(e,t,n)=>-mp(-e,t,n);function gp(e,t=!1){let n=e.length,[r,i]=[e.map(e=>e[0]),e.map(e=>e[1])],[a,o]=[new Float64Array(n),new Float64Array(n)];t&&(a[0]=-.5,o[0]=3/(r[1]-r[0])*((i[1]-i[0])/(r[1]-r[0])));for(let e=1;e<n-1;e++){let t=(r[e]-r[e-1])/(r[e+1]-r[e-1]),n=t*a[e-1]+2;a[e]=(t-1)/n;let s=(i[e+1]-i[e])/(r[e+1]-r[e])-(i[e]-i[e-1])/(r[e]-r[e-1]);o[e]=(6*s/(r[e+1]-r[e-1])-t*o[e-1])/n}let s=0;if(t){let e=r[n-1]-r[n-2];s=(3/e*(-(i[n-1]-i[n-2])/e)-.5*o[n-2])/(.5*a[n-2]+1)}o[n-1]=s;for(let e=n-2;e>=0;e--)o[e]=a[e]*o[e+1]+o[e];return e=>{let t=fp(e,r[0],r[n-1]),a=0;for(;a<n-2&&t>r[a+1];)a++;let s=r[a+1]-r[a],[c,l]=[(r[a+1]-t)/s,(t-r[a])/s];return c*i[a]+l*i[a+1]+((c**3-c)*o[a]+(l**3-l)*o[a+1])*s*s/6}}function _p(e,t=96){let n=gp(e),[r,i]=[e[0][0],e.at(-1)[0]],a=Float64Array.from({length:t+2},(e,a)=>n(dp(r,i,Math.min(1,a/t)))),o=t/(i-r);return e=>{let n=fp((e-r)*o,0,t),i=Math.floor(n);return a[i]+(a[i+1]-a[i])*(n-i)}}var vp=80,yp={45:[[180.5,0],[178.8,15],[173.4,30],[162,44],[148,54.5],[122,66.5],[88,74.5],[60,76],[30,67],[4,43],[-10,0]],34:[[182,0],[180.8,12],[177.8,24],[171.5,36],[162,46],[152,53],[138,58.5],[118,65],[88,73.5],[60,75.5],[30,67],[4,43],[-10,0]],27:[[182,0],[180,11],[175.6,22],[170.8,32],[163.8,42],[156,49.5],[148,55],[136,59.5],[116,65],[88,72.5],[60,75],[30,66],[4,42],[-9,0]],19:[[177.5,0],[174,10],[169,20],[166,30],[162,40],[155,49],[147.5,56],[135,61],[114,66],[88,71.5],[60,73.5],[30,65],[5,41.5],[-8,0]],10:[[176,0],[170,9],[163,20],[161.4,30],[157.5,40],[153,50],[146,57],[134,62.5],[112,67],[88,70.5],[60,72],[30,63],[6,40.5],[-6,0]],0:[[179,0],[173.4,9],[168.8,19],[166.4,31],[161.4,41],[154,50.8],[143.5,58.5],[129,65],[108,69],[88,69.5],[60,70],[32,60],[9,38],[-2,0]],"-12":[[183,0],[176.4,9],[170.6,20],[167,32],[161.4,42],[152.4,51.4],[138.5,59],[124,65.5],[106,68.5],[88,68],[62,67],[36,55],[15,34],[5,0]],"-24":[[181,0],[176,11],[171,22],[166,32],[159.8,41],[150,50.4],[137,58],[121,63.4],[104,66.4],[86,66],[64,62],[42,50],[24,30],[16,0]],"-36":[[180,0],[178,10],[173.2,20],[166.8,30],[158.8,39.4],[149,49],[136,57],[119,61.4],[103,63.8],[86,63.6],[66,58],[48,45],[32,27],[25,0]],"-48":[[180,0],[178,10],[172.6,19],[165,28],[157.6,38.4],[147.8,47.2],[135,55.2],[118,60],[101,61],[85,60.8],[68,54],[52,41],[38,24],[32,0]],"-60":[[177.6,0],[175.8,9],[170.6,18],[164.2,26.4],[156.4,35.8],[146.4,44.6],[133,52.4],[117,57.2],[99,58],[84,56.8],[69,49],[55,37],[43,22],[38,0]],"-72":[[177,0],[175.6,8],[171.4,16],[164.6,24],[155.2,32.2],[143.4,40.2],[129.4,47.2],[114,51.8],[98,53],[84,50.5],[71,44],[58,33],[48,19],[44,0]],"-84":[[179.8,0],[178.4,8],[174,16],[166.2,23.4],[155,30.2],[141.4,37],[127,43],[112.6,47],[98,47.5],[85,44.5],[73,38],[62,28],[54,16],[50,0]],"-98":[[177.5,0],[176,8],[171,15],[162,21.5],[150,27.5],[136,33],[122,38],[109,40.5],[97,40.5],[86,37.5],[76,31],[67,22],[60,12],[57,0]]},bp={turns:72,low:-128,step:3,rows:78};function xp(e,t,n){let r=76*(1-9e-4*(e-62)),[i,a,o]=[(e-85)/95,(t-45)/79,n/r],s=Math.sqrt(i*i+(Math.abs(a)**2.14+Math.abs(o)**2.14)**(2/2.14)),c=Math.sqrt((i/95)**2+(a/79)**2+(o/r)**2)||1e-9;return s*(s-1)/c}var Sp=null;function Cp(){let{turns:e,low:t,step:n,rows:r}=bp,i=Object.entries(yp).map(([e,t])=>[Number(e),t]);for(let e of[60,72,84,96])i.push([e,Array.from({length:15},(t,n)=>{let r=n/14*Math.PI,[i,a]=[20,130];for(let t=0;t<24;t++){let t=(i+a)/2;xp(vp+t*Math.cos(r),e,t*Math.sin(r))<0?i=t:a=t}return[vp+i*Math.cos(r),i*Math.sin(r)]})]);i.sort((e,t)=>e[0]-t[0]);let a=i.map(([,e])=>gp(e.map(([e,t])=>[Math.atan2(t,e-vp),Math.hypot(t,e-vp)]),!0)),o=new Float64Array((e+1)*r);for(let s=0;s<=e;s++){let c=s/e*Math.PI,l=gp(i.map(([e],t)=>[e,a[t](c)]));for(let i=0;i<r;i++)o[i*(e+1)+s]=l(t+i*n)}let s=new Float64Array(o.length),c=(t,n)=>o[fp(n,0,r-1)*(e+1)+(t<0?-t:t>e?2*e-t:t)];for(let t=0;t<r;t++)for(let r=0;r<=e;r++){let i=(c(r,t+1)-c(r,t-1))/(2*n),a=(c(r+1,t)-c(r-1,t))/(2*Math.PI/e)/c(r,t);s[t*(e+1)+r]=1/Math.sqrt(1+i*i+a*a)}Sp={reach:o,flat:s}}function wp(e,t,n){Sp||Cp();let{turns:r,low:i,step:a,rows:o}=bp,s=Math.hypot(e-vp,n),c=Math.atan2(n,e-vp)/Math.PI*r,l=fp((t-i)/a,1,o-2.51),[u,d]=[Math.round(c),Math.round(l)],[f,p]=[c-u,l-d],[m,h,g]=[.5*(.5-f)**2,.75-f*f,.5*(.5+f)**2],_=r+1,[v,y,b]=[u>0?u-1:1,u,u<r?u+1:r-1],{reach:x,flat:S}=Sp,C=0;for(let e=-1;e<2;e++){let t=(d+e)*_,n=e<0?.5*(.5-p)**2:e?.5*(.5+p)**2:.75-p*p;C+=n*(m*x[t+v]+h*x[t+y]+g*x[t+b])}return(s-C)*S[d*_+y]}function Tp(e,t,n,r,i,a){let[o,s,c]=[e/r,t/i,n/a],l=Math.sqrt(o*o+s*s+c*c),u=Math.sqrt((o/r)**2+(s/i)**2+(c/a)**2)||1e-9;return l*(l-1)/u}var Ep=(...e)=>Float64Array.from(e.slice(1).flatMap(([t,n,r,i],a)=>{let[o,s,c,l]=e[a];return[o,s,c,t-o,n-s,r-c,1/((t-o)**2+(n-s)**2+(r-c)**2),l,i-l]}));function em(e,t,n,r){let i=1/0;for(let a=0;a<r.length;a+=9){let o=e-r[a],s=t-r[a+1],c=n-r[a+2],[l,u,d]=[r[a+3],r[a+4],r[a+5]],f=(o*l+s*u+c*d)*r[a+6];f=f<0?0:f>1?1:f;let[p,m,h]=[o-l*f,s-u*f,c-d*f],g=Math.sqrt(p*p+m*m+h*h)-r[a+7]-r[a+8]*f;g<i&&(i=g)}return i}var tm={at:[158.6,13.5,31.8],radius:12.2,cornea:.95,iris:5.9},nm=14,rm={inner:-15,outer:13.2},im=e=>dp(-1.5,.7,(e-rm.inner)/(rm.outer-rm.inner)),am=_p([[-15,0],[-13.6,.8],[-11.6,2.05],[-9,3.15],[-5,4.05],[-1,4.3],[3,4.05],[7,3.15],[10,1.95],[12,.8],[13.2,0]]),om=_p([[-15,0],[-13.6,-.6],[-11.6,-1.35],[-9,-2.4],[-5,-3.65],[-1,-4.35],[3,-4.5],[7,-3.8],[10,-2.5],[12,-1.05],[13.2,0]]),sm=e=>[im(e)+am(e),im(e)+om(e)];function cm(e,t,n,r){let[i,a,o]=[r-tm.at[2],n-tm.at[1],t-tm.at[0]],s=Tp(o,a,i,nm,nm,15.8);e=mp(e,s,dp(6,2.2,K(-1,6,a)));let[c,l]=sm(i),u=Math.max(rm.inner-i,i-rm.outer,0),d=Math.hypot(Math.max(a-c,l-a),u)*(u||Math.max(a-c,l-a)>0?1:-1),f=Math.max(d,11.1-Math.hypot(o,a,i),dp(-2,3.6,K(8.5,11.8,Math.abs(i+.5)))-o);return e=hp(e,f,.9),e=mp(e,Tp(o-3.4,a+.9,i+12.7,3.1,2,2.6),1.4),mp(e,Tp(o-2.4,a-.3,i-12.3,3.2,2.6,2.5),1.2)}function lm(e,t,n){let[r,i,a]=[Math.abs(n)-tm.at[2],t-tm.at[1],e-tm.at[0]];if(r<rm.inner-3||r>rm.outer+3||a<0||Math.hypot(a,i,r)>19)return[0,0];let o=Math.atan2(i,a)/up,[s,c]=sm(fp(r,rm.inner,rm.outer)),l=Math.sqrt(Math.max(9,nm**2*.93-r*r)),[u,d]=[Math.atan2(s,l)/up,Math.atan2(c,l)/up],f=fp((u-d)/44,0,1),p=(u+d)/2;return o>=p?[f*K(p-1,u-4,o)*(1-K(u+9,u+30,o)),0]:[0,f*K(p+1,d+4,o)*(1-K(5,26,d-o))]}var um=Ep([170.8,19,0,6],[177.4,6,0,6.6],[185.4,-6,0,6.8],[191,-14.5,0,7]),dm=Ep([190.5,-21.6,0,3.6],[179,-26.6,0,3.8]),fm=Ep([190,-19.2,7.8,4.6],[184.4,-19.4,12.4,5],[178.6,-21.8,14,4.2],[175.8,-25,12,3]),pm=Ep([190.5,-29,4.2,1.9],[186.8,-27.4,6.4,2.7],[181.6,-27.4,8.6,2.5]),mm=Ep([186,-27,6.6,2.7],[184.4,-17,6.2,2]);function hm(e,t,n,r){let i=em(t,n,r,um);i=mp(i,Tp(t-192,n+17.4,r,7.6,6.8,8.2),7),i=mp(i,em(t,n,r,dm),4);let a=em(t,n,r,fm),o=dp(3,15,K(-16,8,n));return e=mp(e,i,o),e=mp(e,a,3.4),hp(e,mp(em(t,n,r,pm),em(t,n,r,mm),2),1.6)}function gm(...e){let t=[...e.slice(1).reverse().map(([e,t,n,r])=>[e,t,-n,r]),...e],[n,r,i]=[0,1,3].map(e=>_p(t.map(t=>[t[2],t[e]]),120)),a=e.at(-1)[2],o=_p(Array.from({length:29},(e,t)=>{let i=a*t/28;return[i,1/Math.hypot(1,n(i+.5)-n(i-.5),r(i+.5)-r(i-.5))]}),56);return(e,t,s)=>{let c=Math.max(0,s-a);return Math.sqrt(((e-n(s))**2+(t-r(s))**2)*o(s)**2+c*c)-i(s)}}var _m=gm([179.8,-45.3,0,3.5],[180,-44.9,4.4,3.6],[178.2,-45.5,10,3.2],[174.4,-46.8,16,2.5],[169.8,-48,21.8,1.6],[163.6,-49,27.5,.7]),vm=gm([178.4,-52.5,0,3.9],[178.1,-52.5,6,3.9],[176.2,-52.2,12,3.4],[172.4,-51.5,18,2.5],[168.8,-50.5,22.6,1.5],[163.6,-49.3,27.5,.7]),ym=_p([[0,-42],[2,-41.6],[4.6,-41.1],[7.6,-41.6],[12,-43.2],[18,-45.8],[23,-48],[26.8,-49.3]],40),bm=_p([[0,-57.3],[5,-57.2],[10,-56.3],[15,-54.7],[20,-52.5],[24,-50.5],[26.8,-49.3]],40),xm=Ep([171,-48.9,23,.5],[166.6,-49.6,28.6,.3]);function Sm(e,t,n,r){let i=mp(_m(t,n,r),vm(t,n,r),.8);return e=mp(e,i,dp(dp(4.5,8,K(-52,-57,n)),1.2,K(15,25,r))),hp(e,em(t,n,r,xm),2)}var Cm={at:[82,0,70],back:15*up,off:21*up},wm=[-Math.sin(Cm.back),Math.cos(Cm.back),0],Tm=[-Math.cos(Cm.back)*Math.cos(Cm.off),-Math.sin(Cm.back)*Math.cos(Cm.off),Math.sin(Cm.off)],Em=[Math.cos(Cm.back)*Math.sin(Cm.off),Math.sin(Cm.back)*Math.sin(Cm.off),Math.cos(Cm.off)];function eh(e,t,n){let[r,i,a]=[e-Cm.at[0],t-Cm.at[1],n-Cm.at[2]];return[r*Tm[0]+i*Tm[1]+a*Tm[2],r*wm[0]+i*wm[1],r*Em[0]+i*Em[1]+a*Em[2]]}function th(e,t){let n=fp(((e-7.5)*6+(t+19.5)*30)/936,0,1);return Math.hypot(e-7.5-6*n,t+19.5-30*n)-dp(9.6,20,n)}var nh=(e,t,n,r,i)=>Math.hypot(e-n,t-r)-i,rh=Ep([16.2,10.6,3,2.3],[14,22,2.6,1.6]),ih=Ep([16,10.4,3,2.2],[4,13.6,2,1.7]),ah=Ep([-1,7.6,-.5,2.3],[9,2.6,-7.2,1.2]);function oh(e,t,n,r){let[i,a,o]=eh(t,n,r),s=th(i,a),c=Math.atan2(a-8,i-12)/up,l=1+.06*Math.max(0,i)+1.2*K(-12,-2,s),u=-mp(-s,-(Math.abs(o-l)-1.7),2.4),d=dp(.6,2.7,K(-68,-20,c)*(c>120?1-.4*K(150,190,c):1));u=mp(u,Math.hypot(s+2.5,(o-l-1.6)*.85)-d,1.6);let f=Math.atan2(+a,i-8)/up,p=K(-88,-50,f)*(1-K(48,66,f));return u=mp(u,Math.hypot(nh(i,a,7.4,.4,14),o-l-1.3)-dp(.4,2.7,p),2),u=mp(u,em(i,a,o,rh),3),u=mp(u,em(i,a,o,ih),2.4),u=mp(u,Tp(i-7.2,a+21,o-1.6,8.6,8.8,3.3),3),u=hp(u,i+3,5),e=mp(e,u,3),e=hp(e,Tp(i-7.4,a+.5,o-1,11,12.4,8),3.4),e=mp(e,em(i,a,o,ah),4.5),e=mp(e,Tp(i+.6,a+3.6,o-.6,3.6,5.2,3.2),4.4),e=mp(e,Tp(i-6.4,a+13.4,o-2.6,3.6,2.5,2.6),2)}var sh=[168,-98.5,-.344,-.939],ch=(e,t)=>.7*pp(t+18,16)*K(172,190,e),lh=(e,t)=>.55*(t/(18+Math.abs(t)))*K(-34,-46,e)*K(-90,-70,e);function uh(e,t,n){let r=Math.hypot(e-88,t-8,n)-132;if(r>60)return r;e>150&&(n+=ch(e,t),t+=lh(t,n));let i=Math.abs(n),a=wp(e,t,i);return t>52&&(a=dp(a,xp(e,t,i),K(52,74,t))),e>120&&(a-=dh(e,t,i,n)),t<-40&&(a=-mp(-a,-((e-sh[0])*sh[2]+(t-sh[1])*sh[3]),13)),Math.hypot(e-tm.at[0],t-tm.at[1],i-tm.at[2])<27&&(a=cm(a,e,t,i)),Math.hypot(e-184,t+8,i)<42&&(a=hm(a,e,t,i)),Math.hypot(e-176,t+49,i)<36&&(a=Sm(a,e,t,i)),Math.hypot(e-66,t,i-76)<46&&(a=oh(a,e,t,i)),a}function dh(e,t,n,r){let i=0;i+=.7*pp(t-30-.08*n,8)*pp(n-22,15);let a=K(-43,-38,t)*(1-K(-30,-26,t));i+=a*(.5*pp(n-5.2,2.8)-.75*pp(n,2.8));let o=19+(-20-t)*.46;i+=(-.55*pp(n-o,3.6)+.35*pp(n-o-7,7))*K(-50,-40,t)*(1-K(-24,-17,t)),i+=1.2*pp(t+8,13)*pp(n-38,14)+.7*pp(t+50,8)*pp(n-34,6);let s=7-.5*(n-16);return i-=.4*pp(t-s+3,4)*K(14,20,n)*(1-K(34,46,n)),(i+=1.1*pp(t+83,9)*pp(n-3,9)-.6*pp(t+68,5)*pp(n,17))*K(120,135,e)}function fh(e,t,n){let r=Math.abs(n);if(Math.hypot(e-88,t-8,n)>140)return 0;let[i,a,o]=[r-tm.at[2],t-tm.at[1],e-tm.at[0]];if(o>-4&&i>-20&&i<20&&a>-11&&a<13||e>160&&r<30&&t>-62&&t<-37||e>170&&r<20&&t>-33&&t<-8)return 3;if(r>62&&e>30&&e<98&&t>-42&&t<44){let[n,i,a]=eh(e,t,r),o=th(n,i);return o<1.5&&a>-1.5?3:o<5?2:1}return e>140&&r<46&&t<42&&t>-66?2:+(e>92&&t<62)}var ph=[[197,-18,0,13,.8],[182,-21,14,8,.55],[160,-14,40,20,.6],[181,-84,0,13,.28],[180,24,0,10,.18]],mh=[[163,4,28,9,.26],[165,14,18,6,.35],[140,-74,34,24,.62],[172,-72,8,18,.4],[174,-34,14,9,.35],[140,42,56,22,.35]],hh=[[181,-84,0,14,.3]],gh=e=>-48.75-.35*pp(e,4)-.5*K(8,24,e);function _h(e,t,n){e>150&&(n+=ch(e,t),t+=lh(t,n));let r=Math.abs(n),i=n=>{let i=0;for(let a=0;a<n.length;a++){let o=n[a],s=((e-o[0])**2+(t-o[1])**2+(r-o[2])**2)/(o[3]*o[3]);s<6&&(i=Math.max(i,o[4]*Math.exp(-s)))}return i},[a,o,s,c]=[i(ph),0,0,0],l=i(mh);if(r>62){let[n,i,s]=eh(e,t,r),c=th(n,i);if(c<4&&n>-3&&s>-6){let e=(1-K(0,4,c))*K(-3,3,n);a=Math.max(a,e*(.3+.22*K(-7,-1,c))),o=e*K(-9,-3,c)*.5,l*=1-e}}e>172&&r<19&&t>-30&&t<-10&&(o=Math.max(o,.35*K(9,14,r))),e>160&&r<27&&t<-36&&t>-62&&(s=K(-.7,.7,Math.min(ym(r)-t,t-bm(r))-.2)*K(26.6,24,r),a=Math.max(a,.45*s),l*=1-s);let[u,d,f]=[r-tm.at[2],t-tm.at[1],e-tm.at[0]];if(f>-3&&Math.hypot(f,d,u)<19){let[e,t]=sm(fp(u,rm.inner,rm.outer)),n=Math.max(rm.inner-u,u-rm.outer,0),r=Math.max(d-e,t-d,n);s=Math.max(s,.75*(1-K(-.1,.9,r))),a=Math.max(a,.5*(1-K(.4,3.2,r)),.2*pp(r-4,5))}c=K(150,176,e)*(1-K(12,34,r))*K(-30,-20,t)*.8+i(hh);let p=e>163&&r<28?.9*pp(t-gh(r),.75)*(1-K(25,28,r)):0;return{blood:a,cold:l,thin:o,lip:s,oil:c,brow:Math.max(xh(e,t,r),p),hair:function(e,t,n){let r=dp(-14,-40,K(80,30,e)),[i,a]=eh(e,t,n),o=n>60?K(1,7,th(i,a)):1;return K(9,-9,e-vh(t))*K(r-6,r+6,t)*o}(e,t,r)}}var vh=_p([[-12,88],[0,95],[14,98],[26,104],[36,117],[46,133],[56,146],[64,153],[70,159],[76,168],[84,182]],60),yh=_p([[10,27],[16,28.6],[24,31],[32,33],[40,33.8],[47,31.9],[54,27.4]],60),bh=_p([[10,3.6],[14,5],[22,5.4],[32,4.4],[42,3],[50,1.7],[54,.7]],60);function xh(e,t,n){return n<8||n>56||e<130||t<15||t>45?0:(1-K(.45,1.25,Math.abs(t-yh(n))/bh(n)))*K(9,17,n)*(1-K(48,55,n))}function Sh(e,t,n=200){let r=n;for(let n=0;n<40;n++){let n=uh(r,e,t);if(n<.02)break;r-=n*.8}return r}function Ch(e,t,n,r=.6){let i=[uh(e+r,t,n)-uh(e-r,t,n),uh(e,t+r,n)-uh(e,t-r,n),uh(e,t,n+r)-uh(e,t,n-r)],a=Math.hypot(...i)||1;return i.map(e=>e/a)}function wh(e=1){let t=function(e){let t=e;return()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/2**32}(11),n=Object.fromEntries([`brows`,...Th].map(e=>[e,{position:[],normal:[],index:[]}])),r=({position:e,normal:t,index:n},r,i,a)=>{let o=r.length,s=e.length/3;r.forEach((c,l)=>{let[u,d]=[r[Math.max(0,l-1)],r[Math.min(o-1,l+1)]],f=d.map((e,t)=>e-u[t]),p=[f[1]*a[2]-f[2]*a[1],f[2]*a[0]-f[0]*a[2],f[0]*a[1]-f[1]*a[0]],m=(Math.hypot(...p)||1)/(i*.5*(1-(l/(o-1))**2)),h=n=>{let[r,i,o]=c.map((e,t)=>e+n*p[t]/m);e.push(-i/1e3,r/1e3,o/1e3),t.push(-a[1],a[0],a[2])};if(l<o-1){h(-1),h(1);let e=s+l*2;l<o-2?n.push(e,e+1,e+3,e,e+3,e+2):n.push(e,e+1,e+2)}else h(0)})};for(let i of[-1,1]){let a=Math.round(330*e);for(let e=0;e<a;e++){let o=11+42*((e+t())/a)**.92,s=(t()+t()-1)*.9,c=yh(o)+s*bh(o)+i*.4,l=(o-11)/42,u=dp(66,-10,K(0,.5,l))-22*K(.5,1,l)-s*26+(t()-.5)*20,d=dp(5,8.5,K(0,.3,l))*dp(1,.62,K(.6,1,l))*(.75+.4*t()),f=[],p=null;for(let e=0;e<4;e++){let t=e/3*d,n=(u-e*5*(s>0?1:-.4))*up,[r,a]=[c+Math.sin(n)*t,o+Math.cos(n)*t],l=Sh(r,a,186),m=Ch(l,r,a);p??=m;let h=[-.2,.45,.75,.6][e];f.push([l+m[0]*h,r+m[1]*h,(a+m[2]*h)*i])}r(n.brows,f,.17,[p[0],p[1],p[2]*i])}for(let a of[!0,!1]){let o=Math.round((a?84:44)*e);for(let e=0;e<o;e++){let s=(e+.3+.4*t())/o,c=dp(a?-11:-8,13,s),l=sm(c)[+!a]+(a?.35:-.35),u=13.65,d=Math.sqrt(Math.max(1,u*u-l*l-c*c*u*u/15.4**2)),f=(a?8.2:4.8)*(.55+.45*Math.sin(Math.PI*fp(s*.9+.16,0,1)))*(.8+.3*t()),p=(c*1.7+((e%3-1)*5+(t()-.5)*8)*-1)*up,m=[],[h,g]=[0,0];for(let e=0;e<=4;e++){let t=[d+h*Math.cos(p),l+g,c+h*Math.sin(p)];m.push([tm.at[0]+t[0],tm.at[1]+t[1],(tm.at[2]+t[2])*i]);let n=(a?dp(-12,62,e/4):dp(-34,6,e/4))*up;h+=Math.cos(n)*f/4,g+=Math.sin(n)*f/4}r(n[Eh(a,i)],m,a?.26:.17,[.3,a?-.95:.95,0])}}}return Object.fromEntries(Object.entries(n).map(([e,{position:t,normal:n,index:r}])=>[e,{position:new Float32Array(t),normal:new Float32Array(n),index:new Uint32Array(r)}]))}var Th=[`lidUpL`,`lidLowL`,`lidUpR`,`lidLowR`],Eh=(e,t)=>`lid${e?`Up`:`Low`}${t<0?`L`:`R`}`;function eg(e){let[t,n,r]=[[],[],[]],[i,a]=[28,6];for(let o=0;o<=i;o++){let s=dp(-13.4,12.6,o/i),c=sm(s)[1]+.12,l=tm.radius+.2+.55*K(-9,-14,s),u=Math.sqrt(Math.max(.5,l*l-c*c-s*s*(Math.abs(s)>10?.86:1))),d=.42*Math.sin(Math.PI*(o+.6)/(i+1.2))**.5;for(let l=0;l<a;l++){let f=l/a*2*Math.PI,p=[Math.cos(f)*.9,Math.sin(f),0],m=[tm.at[0]+u+p[0]*d,tm.at[1]+c+p[1]*d,e*(tm.at[2]+s)];if(t.push(-m[1]/1e3,m[0]/1e3,m[2]/1e3),n.push(-p[1],p[0],0),o===i)continue;let[h,g]=[o*a+l,o*a+(l+1)%a],_=[h,g,g+a,h,g+a,h+a];r.push(...e>0?_:_.reverse())}}return{position:new Float32Array(t),normal:new Float32Array(n),index:new Uint32Array(r)}}function tg(e,t,n,[r,i,a]){let o=Math.abs(n),s=0;if(e>172&&o<14&&t>-30&&t<-10)s=K(1.6,.5,Math.min(em(e,t,o,pm),em(e,t,o,mm)))*K(-28.4,-25.4,t);else if(o>55&&Math.hypot(e-78,t)<20){let[n,r,i]=eh(e,t,o);s=.9*pp(n-2.6,3.4)*pp(r+2.4,3.6)*K(-1,-4.5,i)}let c=0;for(let[o,s]of[[2.6,.27],[8,.36],[24,.37]])c+=s*fp(1-uh(e+r*o,t+i*o,n+a*o)/o,0,1);return(1-c)*(1-s)}function ng(e,t=2.2){for(let n=0;n<4;n++){let n=uh(...e)+t;if(n<=0)break;let r=Ch(...e,1.2);for(let t=0;t<3;t++)e[t]-=r[t]*n}return e}var rg=Math.PI/180,ig=1.7,ag=.2674*ig,og=.706*ag,sg=ig/1.75,cg={spineA:.18*sg,spineB:.28*sg,neck:.125*sg,skull:.18,femur:ag,tibia:.83*ag,foot:.135,toes:.055,humerus:og,forearm:.75*og,hand:.108*ig*.48,fingers:.108*ig*.52},lg=.125*sg,ug=(cg.spineA+cg.spineB)/2.7;Object.assign(cg,{tailA:1.9*ug,tailB:1.7*ug,tailC:1.3*ug});var dg={spineA:.021,spineB:.018,neck:.012,skull:.07,tailA:.022,tailB:.015,tailC:.009,femur:.015,tibia:.013,foot:.02,toes:.008,humerus:.012,forearm:.01,hand:.02,fingers:.007},fg={spineA:.2,spineB:.24,neck:.02,skull:.07,tailA:.1,tailB:.04,tailC:.01,femur:.1,tibia:.045,foot:.01,toes:.004,humerus:.027,forearm:.016,hand:.004,fingers:.002},pg={along:-.075,down:.045,z:.088},mg={back:.045,down:.115,z:.158},hg=.5,gg=9,_g=.0095,vg=.0125,yg=(e,t)=>cg[e]*Math.sin(t*rg),bg=e=>-Object.entries(e).reduce((e,[t,n])=>e+yg(t,n),0),xg=(e,t,n)=>e+(t-e)*n,Sg=(e,t,n)=>Math.min(n,Math.max(t,e)),Cg=(e,t,n)=>{let r=Sg((n-e)/(t-e),0,1);return r*r*(3-2*r)},wg=(e,t,n)=>[e*Math.cos(n*rg)+t*Math.sin(n*rg),e*Math.sin(n*rg)-t*Math.cos(n*rg)],Tg={spikes:[`nose`],tilt:0,droop:28,outcome:`walks`},Eg=e=>{let t={...Tg,...e};return{...t,droop:Sg(t.droop,0,60),tailBroken:t.tailBroken??t.outcome===`tailBreaks`}},e_=40;function t_(e){let{tilt:t,outcome:n}=Eg(e);return n===`topples`?`heap`:t>=e_?`upright`:`fours`}var n_={fours({droop:e,tailBroken:t}){let n={humerus:[252,8],forearm:[279],hand:[298],fingers:[0]},r=e=>Object.fromEntries(Object.entries(e).map(([e,[t]])=>[e,t])),i=_g+bg(r(n))+mg.down,a=i-pg.down-vg,o=e=>({femur:[xg(292,318,e),2.5],tibia:[xg(255,195,e)],foot:[295],toes:[0]}),[s,c]=[0,1];for(let e=0;e<40;e++){let e=(s+c)/2;bg(r(o(e)))>a?s=e:c=e}return{height:i,spine:[0,0],headDown:[-16,-29],neckUp:34,sway:7,tail:t?[[`tailA`,188,0],[`tailB`,262,0],[`tailC`,250,0]]:[[`tailA`,186+e*.57,0],[`tailB`,188+e*.75,0],[`tailC`,189+e*.6,0]],tailStretch:1,arms:[n,n],legs:[o(s),o(s)]}},upright({tilt:e,tailBroken:t}){let n=xg(64,80,Sg((e-e_)/35,0,1)),r={humerus:[276,9],forearm:[331,-4],hand:[348],fingers:[328]},i={femur:[288,3],tibia:[259],foot:[333],toes:[0]},[,a]=wg(pg.along,pg.down,n),o=vg-a+bg({femur:288,tibia:259,foot:333}),s=t?[[`tailA`,212,0],[`tailB`,280,0],[`tailC`,203,0]]:[[`tailA`,246,0],[`tailB`,231,0],[`tailC`,208,0]],c=o-lg*Math.sin(n*rg)-.016;return{height:o,spine:[n,n-5],headDown:[n-34,-38],neckUp:n-8,sway:0,tail:s,tailStretch:c/bg(Object.fromEntries(s)),arms:[r,r],legs:[i,i]}},heap({tailBroken:e}){return{height:.152,spine:[16,33],headDown:[-14,-46],neckUp:50,sway:0,tail:e?[[`tailA`,152,4],[`tailB`,238,10],[`tailC`,183,40]]:[[`tailA`,156,6],[`tailB`,164,16],[`tailC`,187,26]],tailStretch:1,arms:[{humerus:[334,44],forearm:[333.5,14],hand:[352,6],fingers:[0,4]},{humerus:[206,24],forearm:[341.3,8],hand:[352,4],fingers:[0,4]}],legs:[{femur:[185,16],tibia:[180.4,6],foot:[191,4],toes:[180,4]},{femur:[-4,76,90],tibia:[183,6,90],foot:[180,48,90],toes:[180,48,90]}]}}},r_={leg:[`femur`,`tibia`,`foot`,`toes`],arm:[`humerus`,`forearm`,`hand`,`fingers`]},i_=[`hipL`,`hipR`,`shoulderL`,`shoulderR`],a_={hipL:`leg`,hipR:`leg`,shoulderL:`arm`,shoulderR:`arm`},o_=20,s_=13,c_=[-6,16];function l_(e){let{limbs:t}=Eg(e);if(!t)return null;let n=e=>i_.filter(n=>t[n]===e),[r,i]=n(`arm`),a={heel:n(`leg`)[0],thumbL:r,thumbR:i,...t},o={...a_,heel:`hipL`,thumbL:`shoulderL`,thumbR:`shoulderR`};return Object.keys(o).every(e=>a[e]===o[e])?null:a}var u_=e=>!!e&&i_.some(t=>e[t]!==a_[t]),d_=(e,t)=>!t||t[e]===a_[e]?e.at(-1):`@${e}`,f_=([e,t,n],r)=>{let[i,a]=[Math.cos(r*rg),Math.sin(r*rg)];return[e,t*i-n*a,t*a+n*i]};function p_({height:e,spine:t,lean:n,tip:r}){let i=[0,e,0];return[`spineA`,`spineB`].map((e,a)=>{let[o,s]=[t[a]*rg,n[a]*rg],c=f_([Math.cos(o),Math.sin(o),0],r[a]),l=f_([Math.sin(s)*Math.sin(o),-Math.sin(s)*Math.cos(o),Math.cos(s)],r[a]),u=cg[e],d={id:e,bone:e,start:i,end:i.map((e,t)=>e+c[t]*u),length:u,lateral:l};return i=d.end,d})}var m_=([e,t])=>Object.fromEntries(i_.map(n=>{let r=n.endsWith(`L`)?-1:1;return[n,n.startsWith(`hip`)?d1(o1(e),[pg.down,pg.along,r*pg.z]):d1(o1(t),[mg.down,t.length-mg.back,r*mg.z])]})),h_={leg:{femur:[292,26,3],tibia:[255,-60,0],foot:[295,0,0],toes:[0,0,0]},arm:{humerus:[252,-27,8],forearm:[279,39,0],hand:[298,0,0],fingers:[0,0,0]}},g_={leg:[-.2,1.45],arm:[-.3,1.3]},__={leg:vg,arm:_g},v_={leg:.74,arm:.63},y_=(e,t)=>Object.fromEntries(Object.entries(h_[e]).map(([e,[n,r,i]])=>[e,[n+r*t,i]])),b_=e=>-Object.entries(e).reduce((e,[t,[n,r]])=>e+yg(t,n)*Math.cos(r*rg),0);function x_(e,t){let[n,r]=g_[e];for(let i=0;i<40;i++){let i=(n+r)/2;b_(y_(e,i))+__[e]>t?n=i:r=i}return y_(e,n)}function S_(e,t,n){let r=m_(p_({...n,height:0}));return Math.min(...e.filter(e=>t[e]===`arm`).map(e=>b_(y_(`arm`,0))+__.arm-r[e][1]))}var C_=(e,t)=>t[`${e}L`]===t[`${e}R`]?0:t[`${e}R`]===`arm`?1:-1,w_={hipL:{arm:{humerus:[188.6,28],forearm:[182.4,10],hand:[183,6],fingers:[180,6]}},hipR:{arm:{humerus:[196.6,62],forearm:[354.2,20],hand:[352,6],fingers:[0,4]}},shoulderL:{leg:{femur:[28,22],tibia:[250,2],foot:[335],toes:[0]}},shoulderR:{leg:{femur:[334.7,32],tibia:[357.4,10],foot:[78,10],toes:[82,10]}}},T_={L:-93,R:97},E_=122,e1={hip:15,shoulder:-22},t1={leg:.045,arm:.06},n1={leg:.08,arm:.05},r1={fours(e,t){let n={spine:[0,0],lean:[o_*C_(`hip`,t),s_*C_(`shoulder`,t)],tip:[0,0]},r=m_(p_({...n,height:0})),[i,a]=[`hip`,`shoulder`].map(e=>Math.min(...[`L`,`R`].map(n=>v_[t[e+n]]-r[e+n][1]))),o=Sg(Math.asin((a-i)/(cg.spineA+cg.spineB))/rg,...c_),s={...n,spine:[o,o]},c=S_(i_,t,s),l=m_(p_({...s,height:c}));return{...s,height:c,hang:Object.fromEntries(i_.map(e=>[e,x_(t[e],l[e][1])]))}},upright(e,t){let n=n_.upright(e),r=C_(`hip`,t),i={spine:n.spine,lean:[0,0],tip:[o_*r,-.5*o_*r]},a=S_([`hipL`,`hipR`],t,i),o=p_({...i,height:a}),s=m_(o),c={shoulderL:{femur:[346,6],tibia:[272],foot:[330],toes:[340]},shoulderR:{femur:[314,6],tibia:[258],foot:[325],toes:[335]}},l=e=>t[e]===`leg`?c[e]:n.arms[0],u=d1(o1(o[0]),[0,-.12142857142857143,0])[1]-.016;return{...i,height:a,tailStretch:u/bg(Object.fromEntries(n.tail)),hang:Object.fromEntries(i_.map(e=>[e,e.startsWith(`hip`)?x_(t[e],s[e][1]):l(e)]))}},heap(e,t){let{falls:n}=e,r=n_.heap(e);if(!(n in T_)){let e={hipL:r.legs[0],hipR:r.legs[1],shoulderL:r.arms[0],shoulderR:r.arms[1]};return{lean:[0,0],tip:[0,0],hang:Object.fromEntries(i_.map(n=>[n,w_[n][t[n]]??e[n]]))}}let i=T_[n],[a,o]=[Math.cos(i*rg),Math.abs(Math.sin(i*rg))],s=(e,r)=>r.down*a+r.z*o+n1[t[e+n]],[c,l]=[Math.max(s(`hip`,pg),.036*a+.084*Math.hypot(a,1.86*o)),s(`shoulder`,mg)],u=Math.asin((l-c)/(cg.spineA+cg.spineB))/rg,d={height:c,spine:[u,u],lean:[i,i],tip:[0,0]},f=m_(p_(d)),p=r1.fours(e,t).hang,[m,h]=[{},{}];for(let e of i_){let r=!e.endsWith(n),a=r_[t[e]].reduce((e,t)=>e+cg[t],0),o=t=>Math.asin((f[e][1]-t)/a)/rg,s=r?n===`L`?-o(.12):0:o(t1[t[e]]),c=r?e1[e.slice(0,-1)]:0;m[e]=r?n===`L`?i:E_:Math.sign(i)*90;let l=e=>r&&(e===`hand`||e===`fingers`)?180:0;h[e]=Object.fromEntries(Object.entries(p[e]).map(([e,[t]])=>[e,[t+c,s,l(e)]]))}return{...d,roll:Math.sign(i)*90,rolls:m,hang:h,headDown:[-6,-14],neckUp:58,tail:n_.fours(e).tail}}};function i1(e){let t=Eg(e),n=t_(t),r=l_(t);return{stance:n,...n_[n](t),...u_(r)&&r1[n](t,r),...r&&{limbs:r}}}function a1({build:e,plan:t=i1(e),lift:n=0,yaw:r=0,pitch:i=0,tilt:a=0,sway:o=0}={}){let s=[],c=(e,t,n,{side:r=0,splay:i=0,twist:a=0,yawDeg:o=0,rollDeg:c=0,stretch:l=1,roll:u=0,suffix:d=r<0?`L`:`R`}={})=>{let f=cg[e]*l,[p,m,h,g]=[n*rg,o*rg,c*rg,a*rg],_=Math.sin(i*rg)*r,v=Math.cos(i*rg),y=[v*Math.cos(p)*Math.cos(m),v*Math.sin(p),_+v*Math.cos(p)*Math.sin(m)];u&&(y=f_(y,u));let b=t.map((e,t)=>e+f*y[t]),x={id:e+(r===0?``:d),bone:e,radius:dg[e],length:f,mass:fg[e],start:t,end:b};if(e===`neck`||e===`skull`){let e=[-Math.sin(m),0,Math.cos(m)],t=[-Math.sin(p)*Math.cos(m),Math.cos(p),-Math.sin(p)*Math.sin(m)];x.lateral=e.map((e,n)=>e*Math.cos(h)+t[n]*Math.sin(h))}else g&&(x.lateral=[0,r*Math.sin(g),Math.cos(g)]);return u&&(x.lateral=f_(x.lateral??[0,0,1],u)),s.push(x),b},{spine:l,tail:u,arms:d,legs:f,tailStretch:p}=t,m=[0,t.height,0],h;if(t.hang){let e=p_(t);for(let t of e)s.push({...t,radius:dg[t.bone],mass:fg[t.bone]});h=e[1].end}else h=c(`spineB`,c(`spineA`,m,l[0]),l[1]);c(`skull`,c(`neck`,h,xg(t.headDown[0],t.neckUp,n),{yawDeg:r*hg}),xg(t.headDown[1],i,n),{yawDeg:r,rollDeg:a});let[g,_]=wg(-.12142857142857143,0,l[0]),{roll:v}=t,y=t.hang?d1(o1(s[0]),[0,-.12142857142857143,0]):[m[0]+g,m[1]+_,0];u.reduce((e,[t,n,r],i)=>c(t,e,n,{yawDeg:r+o*[.3,.7,1][i],stretch:p,roll:v}),y);let b=(e,[t,n],r,i)=>{for(let a of[-1,1]){let o=[e[0]+t,e[1]+n,a*r];for(let[e,[t,n,r]]of Object.entries(i[a<0?0:1]))o=c(e,o,t,{side:a,splay:n,twist:r})}};if(t.hang){let e=m_(s);for(let n of i_){let[r,i]=[n.endsWith(`L`)?-1:1,d_(n,t.limbs)],a=e[n];for(let[e,[o,s,l]]of Object.entries(t.hang[n]))a=c(e,a,o,{side:r,suffix:i,splay:s,twist:l,roll:t.rolls?.[n]})}}else b(m,wg(pg.along,pg.down,l[0]),pg.z,f),b(h,wg(-mg.back,mg.down,l[1]),mg.z,d);return{segments:s,spikes:gy(e).map(e=>{let{at:n,axis:r}=vy(e,s,t);return{id:my[e].spike,at:n,direction:r}})}}function o1({start:e,end:t,length:n,lateral:r=[0,0,1]}){let i=t.map((t,r)=>(t-e[r])/n),a=l1(i,r);return{origin:e,x:c1(a),y:i,z:l1(c1(a),i)}}var s1=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],c1=e=>e.map(t=>t/Math.hypot(...e)),l1=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],u1=({x:e,y:t,z:n},r)=>e.map((i,a)=>e[a]*r[0]+t[a]*r[1]+n[a]*r[2]),d1=(e,t)=>u1(e,t).map((t,n)=>t+e.origin[n]),f1=({origin:e,x:t,y:n,z:r},i)=>{let a=i.map((t,n)=>t-e[n]);return[s1(a,t),s1(a,n),s1(a,r)]};function q(e,t,n,r=n,{scale:i=[1,1,1],k:a=.01,cut:o=!1,segment:s=0,run:c=0,aside:l=null}={}){if(l)return p1(e,t,n,r,{scale:i,k:a,cut:o,segment:s,run:c,aside:l});let[u,d,f]=t.map((t,n)=>(t-e[n])/i[n]),[p,m,h]=e,[g,_,v]=i.map(e=>1/e);return{a:e,b:t,ra:n,rb:r,scale:i,k:a,cut:o,segment:s,run:c,ax:p,ay:m,az:h,ex:u,ey:d,ez:f,ix:g,iy:_,iz:v,ee:1/(u*u+d*d+f*f||1),least:Math.min(...i),aside:null,squeeze:0}}function p1(e,t,n,r,{scale:i,aside:a,...o}){let s=1/i[2]-1,c=t.map((t,n)=>t-e[n]),l=s1(c,a)*s;return{...q(e,e.map((e,t)=>e+c[t]+a[t]*l),n,r,o),b:t,scale:i,least:Math.min(...i),aside:a,squeeze:s}}var m1=({scale:e,aside:t},n)=>t?Math.sqrt(1+(e[2]**2-1)*t[n]**2):e[n];function h1(e,t,n={}){let r=Math.min(...t);return q(e,e,r,r,{...n,scale:t.map(e=>e/r)})}var g1=(e,t)=>e.slice(1).map((n,r)=>q(e[r].slice(0,3),n.slice(0,3),e[r][3],n[3],t)),_1=(e,t=.06)=>e.flatMap((n,r)=>{if(!r||r===e.length-1)return[n];let[i,a]=[e[r-1],e[r+1]].map(e=>n.map((r,i)=>xg(r,e[i],Math.min(.45,t/Math.hypot(e[0]-n[0],e[1]-n[1],e[2]-n[2])))));return[i,n.map((e,t)=>(i[t]+2*e+a[t])/4),a]}),v1=e=>[-1,1].flatMap(e);function y1(e,t,n,r,i){let a=(t-e.ax)*e.ix,o=(n-e.ay)*e.iy,s=(r-e.az)*e.iz;if(e.aside){let[t,n,r]=e.aside,i=(a*t+o*n+s*r)*e.squeeze;a+=t*i,o+=n*i,s+=r*i}let c=(a*e.ex+o*e.ey+s*e.ez)*e.ee;if(c=c<0?0:c>1?1:c,i)for(let t=0;t<3;t++)i[t]=e.a[t]+(e.b[t]-e.a[t])*c;let l=a-e.ex*c,u=o-e.ey*c,d=s-e.ez*c;return(Math.sqrt(l*l+u*u+d*d)-e.ra-(e.rb-e.ra)*c)*e.least}var b1=(e,t,n)=>{if(e-t>=n)return t;if(t-e>=n)return e;let r=n-Math.abs(e-t);return Math.min(e,t)-r*r*.25/n};function x1({origin:e,x:t,y:n,z:r},i,a,o){let[s,c,l]=[i-e[0],a-e[1],o-e[2]];return uh((s*n[0]+c*n[1]+l*n[2])*1e3,-(s*t[0]+c*t[1]+l*t[2])*1e3,(s*r[0]+c*r[1]+l*r[2])*1e3)*.001}function S1(e,t,n,r){let i=1/0;for(let a=0;a<e.length;a++){let{join:o,volumes:s,frame:c}=e[a];if(c){let e=x1(c,t,n,r);i=i===1/0?e:b1(i,e,o);continue}let l=1/0,u=1/0;for(let e=0;e<s.length;e++){let i=s[e],a=y1(i,t,n,r);i.run&&(a=Math.min(u,a),(u=e+1<s.length&&s[e+1].run===i.run?a:1/0)!==1/0)||(l=i.cut?-b1(-l,a,i.k):l===1/0?a:b1(l,a,i.k))}l!==1/0&&(i=i===1/0?l:b1(i,l,o))}return i}var C1=16,w1=4;function T1(e,t){let n=[1/0,1/0,1/0],r=[-1/0,-1/0,-1/0],i=0;for(let{join:a,volumes:o}of e)for(let e of o)if(i=Math.max(i,e.k,a),!e.cut)for(let[i,a]of[[e.a,e.ra],[e.b,e.rb]])for(let o=0;o<3;o++)n[o]=Math.min(n[o],i[o]-a*m1(e,o)-t*3),r[o]=Math.max(r[o],i[o]+a*m1(e,o)+t*3);for(let e=0;e<3;e++)[n[e],r[e]]=[n[e]-i*.3,r[e]+i*.3];let a=n.map((e,n)=>Math.ceil((r[n]-e)/t/C1)*C1),[o,s,c]=a,l=o*s,u=new Float32Array(l*c),d=[],f=e=>n[0]+e*t,p=e=>n[1]+e*t,m=e=>n[2]+e*t;function h(e,n,r,i,a){let c=(i-1)/2,[l,g,_]=[f(e+c),p(n+c),m(r+c)],v=c*t*Math.sqrt(3)+t*1.5,y=S1(a,l,g,_);if(Math.abs(y)>v){for(let t=r;t<r+i;t++)for(let r=n;r<n+i;r++){let n=e+o*(r+s*t);u.fill(y,n,n+i)}return}let b=[];for(let{join:e,widest:n,volumes:r,frame:i}of a){if(i&&x1(i,l,g,_)>v+n+t)continue;let a=i?r:r.filter(e=>y1(e,l,g,_)<v+n+t);a.length&&b.push({join:e,widest:n,volumes:a,...i&&{frame:i}})}if(i>w1){let t=i/2;for(let i=0;i<8;i++)h(e+(i&1)*t,n+(i>>1&1)*t,r+(i>>2)*t,t,b)}else{d.push([e,n,r,b]);for(let t=r;t<r+i;t++)for(let r=n;r<n+i;r++){let n=o*(r+s*t);for(let a=e;a<e+i;a++)u[n+a]=S1(b,f(a),p(r),m(t))}}}let g=e.map(e=>({...e,widest:e.volumes.reduce((e,t)=>Math.max(e,t.k),e.join)}));for(let e=0;e<c;e+=C1)for(let t=0;t<s;t+=C1)for(let n=0;n<o;n+=C1)h(n,t,e,C1,g);return{values:u,active:d,min:n,n:a}}var E1=[0,1,2,3,4,5,6,7].map(e=>[e&1,e>>1&1,e>>2]);function e0(e,t,n,r,i){let a=S1(e,t+i,n-i,r-i),o=S1(e,t-i,n-i,r+i),s=S1(e,t-i,n+i,r-i),c=S1(e,t+i,n+i,r+i),l=[a-o-s+c,s+c-a-o,o+c-a-s],u=Math.hypot(...l)||1;return[l[0]/u,l[1]/u,l[2]/u]}var t0=8;function n0(e,t,n=null){let{values:r,active:i,min:a,n:[o,s,c]}=T1(e,t),l=o*s,u=e=>a[0]+e*t,d=e=>a[1]+e*t,f=e=>a[2]+e*t,p=new Map,m=[];if(n)for(let[e,a,h,g]of i)for(let i=h;i<Math.min(c-1,h+w1);i++)for(let c=a;c<Math.min(s-1,a+w1);c++)for(let a=e;a<Math.min(o-1,e+w1);a++){if(Math.abs(r[a+o*c+l*i])>t*2.6||!n(u(a+.5),d(c+.5),f(i+.5)))continue;let e=new Int32Array(t0**3),s=(r,o,l,p)=>{let h=p/2/t0,[_,v,y]=[u(a+r/t0+h),d(c+o/t0+h),f(i+l/t0+h)];if(p>1&&t0/p<2**n(_,v,y)&&Math.abs(S1(g,_,v,y))<h*t*2.6){for(let[e,t,n]of E1)s(r+e*p/2,o+t*p/2,l+n*p/2,p/2);return!0}if(p===t0)return!1;m.push({i:a*t0+r,j:c*t0+o,k:i*t0+l,size:p,local:g,sum:[0,0,0],count:0,vertex:-1,corners:null});for(let t=l;t<l+p;t++)for(let n=o;n<o+p;n++)for(let i=r;i<r+p;i++)e[i+t0*(n+t0*t)]=m.length;return!0};s(0,0,0,t0)&&p.set(a+o*c+l*i,e)}let h=new Int32Array(r.length).fill(-1),g=[],_=[],v=[0,1,o,o+1,l,l+1,l+o,l+o+1],y=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],b=[];for(let[e,n,a,m]of i)for(let i=Math.max(0,a-1);i<Math.min(c-1,a+w1);i++)for(let a=Math.max(0,n-1);a<Math.min(s-1,n+w1);a++)for(let n=Math.max(0,e-1);n<Math.min(o-1,e+w1);n++){let e=n+o*a+l*i;if(h[e]>=0||p.has(e))continue;let s=0;for(let t=0;t<8;t++)r[e+v[t]]<0&&s++;if(s===0||s===8)continue;let[c,x,S,C]=[0,0,0,0];for(let[t,n]of y){let i=r[e+v[t]],a=r[e+v[n]];if(i<0==a<0)continue;let o=i/(i-a);c+=(t&1)+((n&1)-(t&1))*o,x+=(t>>1&1)+((n>>1&1)-(t>>1&1))*o,S+=(t>>2)+((n>>2)-(t>>2))*o,C++}let[w,T,E]=[u(n+c/C),d(a+x/C),f(i+S/C)];h[e]=g.length/3,b.push(e),g.push(w,T,E),_.push(...e0(m,w,T,E,t*.3))}let x=[],S=(e,t,n,r,i)=>i?x.push(e,n,t,e,r,n):x.push(e,t,n,e,n,r),C=new Uint8Array(p.size?r.length:0);for(let e of p.keys())C[e]=1;let w=p.size?(e,t,n,r)=>!(C[e]||C[t]||C[n]||C[r]):()=>!0;for(let e of b){let t=r[e]<0;t!==r[e+1]<0&&w(e-o-l,e-l,e,e-o)&&S(h[e-o-l],h[e-l],h[e],h[e-o],!t),t!==r[e+o]<0&&w(e-1-l,e-1,e,e-l)&&S(h[e-1-l],h[e-1],h[e],h[e-l],!t),t!==r[e+l]<0&&w(e-1-o,e-o,e,e-1)&&S(h[e-1-o],h[e-o],h[e],h[e-1],!t)}return p.size&&function(){let e=new Map,n=m.reduce((e,t)=>[Math.min(e[0],t.i),Math.min(e[1],t.j),Math.min(e[2],t.k)],[1/0,1/0,1/0]),i=(t,i,a,c)=>{if(t%t0===0&&i%t0===0&&a%t0===0)return r[t/t0+o*(i/t0+s*a/t0)];let l=t-n[0]+1024*(i-n[1]+1024*(a-n[2])),p=e.get(l);return p===void 0&&e.set(l,p=S1(c,u(t/t0),d(i/t0),f(a/t0))),p},a=new Map,c=(e,t,n)=>{let r=(e>>3)+o*((t>>3)+s*(n>>3)),i=p.get(r);return i?m[i[(e&7)+t0*((t&7)+t0*(n&7))]-1]:(a.has(r)||a.set(r,{size:t0,sum:[0,0,0],count:0,vertex:h[r],own:h[r]>=0}),a.get(r))},l=[[-1,-1],[0,-1],[0,0],[-1,0]],v=[];for(let e of m){let{size:t,local:n}=e,r=new Float64Array(8),a=0;for(let o=0;o<8;o++)r[o]=i(e.i+(o&1)*t,e.j+(o>>1&1)*t,e.k+(o>>2)*t,n),r[o]<0&&a++;if(a===0||a===8)continue;e.corners=r;let o=[e.i,e.j,e.k];for(let i=0;i<12;i++){let a=i>>2,[s,p]=[(a+1)%3,(a+2)%3],m=[0,0,0];[m[s],m[p]]=[i&1,i>>1&1];let h=m[0]+2*m[1]+4*m[2],[g,_]=[r[h],r[h+(1<<a)]];if(g<0==_<0)continue;let y=o.map((e,n)=>e+m[n]*t),b=l.map(([e,t])=>{let n=y.slice();return n[s]+=e,n[p]+=t,c(...n)});if(b.some(e=>e.size<t)||b.find(e=>e.size===t)!==e)continue;y[a]+=t*g/(g-_);let x=[u(y[0]/t0),d(y[1]/t0),f(y[2]/t0)];for(let e of new Set(b))if(!e.own){e.count++;for(let t=0;t<3;t++)e.sum[t]+=x[t];e.local??=n}v.push([b,g>=0])}}for(let e of[...m,...a.values()]){if(e.own||!e.count)continue;let n=e.sum.map(t=>t/e.count),r=t*e.size/t0,{corners:i}=e,a=i&&c1([0,1,2].map(e=>i.reduce((t,n,r)=>t+(r&1<<e?n:-n),0)));for(let t=0;a&&t<2;t++){let t=Sg(S1(e.local,...n),-r*.5,r*.5);for(let e=0;e<3;e++)n[e]-=a[e]*t}let o=e0(e.local,...n,r*.4);e.vertex=g.length/3,g.push(...n),_.push(...o)}let y=(e,t)=>(g[e*3]-g[t*3])**2+(g[e*3+1]-g[t*3+1])**2+(g[e*3+2]-g[t*3+2])**2;for(let[e,t]of v){let n=e.map(e=>e.vertex),r=n.filter((e,t)=>e!==n[(t+1)%4]);t&&r.reverse(),r.length===4&&y(r[1],r[3])<y(r[0],r[2])&&r.push(r.shift());for(let e=2;e<r.length;e++)x.push(r[0],r[e-1],r[e])}}(),{position:new Float32Array(g),normal:new Float32Array(_),index:new Uint32Array(x)}}var r0=[{join:.004,volumes:[h1([.085,.045,0],[.086,.069,.069],{k:.02}),h1([.115,.044,0],[.061,.058,.056],{k:.02}),h1([.055,.03,0],[.055,.05,.058],{k:.02}),...v1(e=>[q([.167,.034,e*.012],[.155,.035,e*.042],.0085,.0068),q([.154,.033,e*.044],[.146,-.004,e*.049],.006,.008),q([.146,-.008,e*.048],[.155,-.019,e*.029],.01,.0095),q([.076,0,e*.049],[.082,-.026,e*.045],.011,.006)]),q([.139,-.007,0],[.142,-.031,0],.026,.023),...v1(e=>g1([[.163,-.037,0,.0085],[.155,-.037,e*.017,.0085],[.13,-.036,e*.027,.008]],{k:.008})),q([.166,.024,0],[.177,.005,0],.0072,.0052,{k:.006}),...v1(e=>[q([.18,.013,e*.031],[.133,.01,e*.02],.018,.009,{cut:!0,k:.005}),h1([.13,.002,e*.07],[.022,.026,.017],{cut:!0,k:.01}),q([.185,-.018,e*.0055],[.15,-.017,e*.004],.0072,.005,{cut:!0,k:.003})]),q([.19,-.007,0],[.15,-.009,0],.0082,.006,{cut:!0,k:.003}),...v1(e=>g1([[.147,-.009,e*.05,.0062],[.134,-.009,e*.059,.0045],[.112,-.008,e*.0635,.004],[.09,-.003,e*.06,.005]],{k:.005}))]},{join:.001,volumes:v1(e=>[...g1([[.16,-.081,0,.0115],[.151,-.078,e*.019,.0105],[.092,-.053,e*.0415,.0095]],{k:.008}),q([.092,-.053,e*.0415],[.084,-.013,e*.05],.0095,.0062,{scale:[1.35,1,.8],k:.008}),q([.102,-.047,e*.044],[.107,-.013,e*.048],.0085,.0045,{k:.008}),...g1([[.159,-.068,0,.008],[.151,-.068,e*.017,.008],[.122,-.062,e*.029,.008]],{k:.008})])}];function i0(e){let t=n0(r0,e);for(let e=0;e<t.position.length;e+=3){let n=ng([...t.position.subarray(e,e+3)].map(e=>e*1e3));t.position.set(n.map(e=>e/1e3),e)}return t}var a0=[{join:.004,volumes:[q([-.005,0,0],[-.06,.022,0],.02,.014,{scale:[1,1,2.3],k:.012}),q([-.06,.022,0],[-.12142857142857143,.004,0],.013,.008,{scale:[1,1,1.5],k:.012}),...v1(e=>{let t=[-.072,-.045,e*.082],n=[[0,-.078,.124],[.022,-.062,.134],[.037,-.04,.139],[.043,-.016,.135],[.038,.006,.12],[.024,.024,.095],[.002,.036,.066]].map(([t,n,r])=>[t,n,r*e]);return[...n.map(e=>q(t,e,.013,.0055,{k:.018})),...n.slice(1).map((e,t)=>q(n[t],e,.0075,.0075,{k:.008})),q([.002,.03,e*.062],[-.03,.014,e*.04],.014,.012,{k:.012}),q(t,[-.142,-.022,e*.062],.02,.016,{k:.01}),q(t,[-.098,-.093,e*.012],.014,.0105,{k:.01}),q([-.142,-.024,e*.062],[-.122,-.09,e*.011],.011,.0085,{k:.008}),h1([-.075,-.045,e*.108],[.024,.024,.024],{cut:!0,k:.004})]})]}],o0=[cg.spineB-mg.back,-mg.down,mg.z],s0=[{join:.004,volumes:v1(e=>{let[t,n,r]=o0,i=[t-.006,n+.022,e*(r-.022)],a=[[t+.012,-.012,.075],[t-.025,-.002,.079],[t-.062,0,.086],[t-.1,-.01,.098],[t-.132,-.028,.112]].map(([t,n,r])=>[t,n,r*e]);return[...a.map(e=>q(i,e,.009,.0045,{k:.016})),...a.slice(1).map((e,t)=>q(a[t],e,.005,.005,{k:.006})),q(i,[t,n+.008,e*(r-.017)],.013,.014),...g1([[t-.022,-.004,e*.086,.005],[t-.02,n+.05,e*(r+.002),.007],[t+.012,n+.035,e*(r+.018),.009]],{k:.006}),q(i,[t+.032,n+.002,e*(r-.03)],.008,.006,{k:.006}),...g1([[t+.018,n+.032,e*(r+.012),.0075],[t+.032,n+.014,e*.105,.006],[t+.03,n+.002,e*.06,.006],[t+.018,n+.008,e*.022,.009]],{k:.004})]})}],c0=[{join:.004,volumes:[q([.242,-.102,0],[.206,-.122,0],.0085,.007,{scale:[1,1,3],k:.006}),q([.2,-.125,0],[.112,-.156,0],.0065,.0065,{scale:[1,1,2.6],k:.006}),q([.112,-.156,0],[.086,-.158,0],.006,.004,{k:.006})]}],l0=cg,u0={femur:[{join:.004,volumes:[h1([0,0,0],[.0225,.0225,.0225],{k:.005}),q([0,.006,.006],[.002,.03,.04],.0125,.015,{k:.008}),q([.004,.012,.05],[0,.06,.044],.014,.016),...g1([[0,.05,.042,.0155],[-.012,l0.femur*.45,.026,.0128],[-.002,l0.femur-.07,.008,.0145],[0,l0.femur-.03,0,.022]],{k:.012}),...v1(e=>[q([-.004,l0.femur-.018,e*.021],[.012,l0.femur-.008,e*.022],.018,.018,{k:.008})])]},{join:.001,volumes:[h1([-.031,l0.femur+.02,0],[.012,.017,.019])]}],tibia:[{join:.004,volumes:[...v1(e=>[h1([.001,.018,e*.02],[.021,.012,.018])]),...g1([[0,.026,0,.02],[-.006,.08,-.002,.0145],[-.003,l0.tibia*.6,-.004,.0112],[0,l0.tibia-.03,-.004,.0135],[0,l0.tibia-.012,-.004,.0175]],{k:.012}),q([0,l0.tibia-.02,-.018],[0,l0.tibia+.008,-.023],.009,.007,{k:.008})]},{join:.001,volumes:g1([[.012,.03,.034,.0095],[.012,.06,.034,.006],[.01,l0.tibia*.6,.029,.0055],[.004,l0.tibia-.03,.023,.0065],[.004,l0.tibia+.012,.026,.0085]],{k:.004})}],foot:[{join:.002,volumes:[h1([.004,.006,0],[.02,.022,.019],{k:.006}),q([.028,.016,.006],[.058,-.012,.004],.016,.0185,{k:.01})]},{join:.001,volumes:[h1([.004,.036,-.011],[.013,.012,.016],{k:.003}),h1([.022,.042,.014],[.012,.018,.012],{k:.003}),h1([.004,.056,-.018],[.012,.011,.0095],{k:.003}),h1([.003,.055,-.002],[.012,.01,.0085],{k:.003})]}],humerus:[{join:.004,volumes:[h1([0,0,-.002],[.0225,.0225,.0225],{k:.006}),q([-.01,.006,.013],[-.004,.035,.008],.013,.012),...g1([[0,.012,.003,.018],[0,.06,.004,.0128],[0,l0.humerus*.55,.002,.0108],[0,l0.humerus-.045,0,.0115],[0,l0.humerus-.018,0,.012]],{k:.01}),q([0,l0.humerus-.018,-.027],[0,l0.humerus-.016,.022],.0085,.0085,{k:.012}),q([-.002,l0.humerus-.002,-.014],[-.002,l0.humerus-.002,.015],.0115,.0105,{k:.006})]}],forearm:[{join:.001,volumes:g1([[.017,-.012,-.006,.0115],[.012,.03,-.008,.0105],[.008,l0.forearm*.5,.009,.0068],[.002,l0.forearm-.012,.015,.0062]],{k:.006})},{join:.001,volumes:g1([[-.004,.014,.014,.0105],[-.002,.035,.013,.0068],[-.008,l0.forearm*.5,-.012,.0078],[-.002,l0.forearm-.03,-.012,.0095],[0,l0.forearm-.01,-.01,.0135]],{k:.006})}],hand:[{join:.001,volumes:[[.008,-.013],[.007,0],[.009,.012],[.023,-.016],[.022,-.005],[.023,.006],[.021,.016]].map(([e,t])=>h1([0,e,t],[.0085,.0078,.0068],{k:.001}))}]},d0=[[-.014,-.027,1,.088,-9,.0062,.0098],[-.004,-.007,1.02,l0.fingers,-1,.0064,.01],[.006,.013,.97,.09,7,.006,.0096],[.015,.031,.9,.072,16,.0054,.0086]],f0=[[-.018,-.029,.98,.056,3,.0088,.0132],[-.005,-.01,1.03,.05,1,.0056,.0098],[.004,.006,1,.046,3,.0052,.0094],[.014,.02,.94,.041,6,.005,.0092],[.02,.032,.86,.036,10,.005,.009]],p0=[[0,.018,-.018,.0078],[.004,.046,-.04,.0072],[-.002,.073,-.053,.0064],[-.008,.094,-.056,.005]],m0={fingers:`hand`,toes:`foot`};function h0(e,t,n){let r=t=>o1(e.find(e=>e.id===t+n)),i=n.endsWith(`L`)?-1:1,[a,o]=[r(m0[t]),r(t)],s=t===`toes`?.066:.031;return(t===`toes`?f0:d0).map(([e,n,r,c,l,u,d],f)=>{let p=d1(a,[t===`toes`?.006:0,s,i*e]),m=d1(a,[0,l0[m0[t]]*r,i*n]),[h,g]=[Math.cos(l*rg),i*Math.sin(l*rg)],[,_,v]=f1(o,m),y=t===`toes`?.004:.011;return{root:p,joints:[m,...(t===`toes`&&f===0?[[.55,y],[1,0]]:[[.48,y],[.78,y*.45],[1,0]]).map(([e,t])=>d1(o,[-t,_+c*e*h,v+c*e*g]))],boneRadius:u,skinRadius:d}})}var g0=(e,t)=>{let n=o1(e.find(e=>e.id===`hand${t}`));return p0.map(([e,r,i])=>d1(n,[e,r,t.endsWith(`L`)?-i:i]))},_0={lift:1,pitch:0};function v0(e){let t=i1(e),{segments:n}=a1({..._0,build:e,plan:t}),r=e=>n.findIndex(t=>t.id===e),i=e=>n[r(e)],a=e=>{let t=o1(i(e)),n=e.endsWith(`L`)?-1:1;return(e,r,i=0)=>d1(t,[e,r,i*n])},o=(e,[t,n,r])=>d1(o1(i(e)),[-n,t,r]),s=(e,t)=>d1(o1(i(e)),[-t,0,0]),c=(e,t,n,a,s,c,l=.045)=>q(o(e,t),o(e,n),a,s,{scale:[1,1,c],k:l,segment:r(e),aside:i(e).lateral}),l=[],u=q(o(`skull`,[.108,-.06,0]),o(`neck`,[.02,-.03,0]),.026,.036,{k:.04,segment:r(`neck`)}),d=[c(`spineA`,[-.09,-.036,0],[.01,-.03,0],.084,.084,1.86),c(`spineA`,[.03,-.038,0],[.17,-.05,0],.095,.11,1.36),c(`spineB`,[.02,-.055,0],[.2,-.055,0],.122,.101,1.28),c(`spineA`,[-.08,-.046,0],[-.1514285714285714,-.05,0],.1,.104,1.36,.06),...g1(_1([[...o(`spineA`,[-.12142857142857143,-.044,0]),.113],[...s(`tailB`,.016),.08],[...s(`tailC`,.002),.047],[...i(`tailC`).end,.014]]),{scale:[1,1,1.06],k:.05,run:1}).map((e,t)=>({...e,segment:r([`tailA`,`tailA`,`tailB`,`tailB`,`tailB`,`tailC`,`tailC`][t])})),q(i(`neck`).start,i(`neck`).end,.064,.056,{k:.05,segment:r(`neck`)}),u],f=(e,t,n,i=.012)=>({...q(e,e,t,t,{k:i,segment:r(n)}),knob:!0});for(let[e,t,n,r]of[[`spineA`,.02,.165,5],[`spineB`,.015,.255,8]])for(let i=0;i<r;i++){let a=xg(t,n,i/(r-1)),[s,c]=[0,.2];for(let t=0;t<14;t++){let t=(s+c)/2;S1([{join:.03,volumes:d.slice(0,7)}],...o(e,[a,t,0]))<0?s=t:c=t}l.push(f(o(e,[a,s-.0075,0]),.012,e,.02))}d.push(...l);for(let e of[-1,1]){let[t,n]=[o(`skull`,[.07,-.03,e*.05]),o(`spineB`,[l0.spineB,-.085,e*.012])],i=o(`neck`,[l0.neck*.45,-.012,0]),a=[0,.2,.4,.6,.8,1].map(e=>{let r=c1(t.map((t,r)=>xg(t,n[r],e)).map((e,t)=>e-i[t])),[a,o]=[0,.2];for(let e=0;e<14;e++){let e=(a+o)/2;S1([{join:.03,volumes:d.slice(0,7)}],...i.map((t,n)=>t+r[n]*e))<0?a=e:o=e}return[...i.map((e,t)=>e+r[t]*(a-.0045)),xg(.0115,.0085,e)]});d.push(...g1(a,{k:.018,segment:r(`neck`),run:-e-2}))}let p=(e,t,n)=>{let[r,a,o]=(e===`leg`?[`femur`,`tibia`,`foot`]:[`humerus`,`forearm`,`hand`]).map(e=>e+t),[s,c,l]=[r,a,o].map(e=>o1(i(e))),u=c.y.map((e,t)=>e-s.y[t]),d=Math.hypot(...u)>.14?c1(u).map(e=>-e):s.x.map(e=>-e),p=(e,...t)=>e.map((e,n)=>e+t.reduce((e,[t,r])=>e+t[n]*r,0)),[m,h]=[i(a).start,i(o).start];return e===`leg`?[f(p(m,[d,.034],[s.y,-.004]),.027,r),...[-1,1].map(e=>f(p(h,[c.z,e*.0265],[c.y,e===n?-.002:-.014],[c.x,e===n?.004:-.004]),.0135,a,.014))]:[f(p(m,[d,.031],[c.y,.004]),.0145,a,.016),f(p(h,[l.z,n*.0235],[c.y,-.012],[l.x,-.014]),.0095,a,.01)]},m=[],h=1;for(let e of[`L`,`R`]){let i=e===`L`?-1:1,o=(e,t,...n)=>{let i=a(e);return g1(n.map(([e,t,n,r])=>[...i(e,t,r),n]),{k:t,segment:r(e),run:++h})},s=e=>[...o(`femur${e}`,.04,[0,0,.086],[-.006,l0.femur*.5,.072],[-.004,l0.femur-.01,.052]),...o(`tibia${e}`,.02,[-.004,.004,.053],[.012,l0.tibia*.3,.05],[.004,l0.tibia*.75,.034,.003],[.004,l0.tibia,.036,.002])],l=e=>[...o(`humerus${e}`,.035,[0,0,.054],[0,l0.humerus*.5,.044],[.002,l0.humerus,.04]),...o(`forearm${e}`,.02,[.004,0,.041],[.002,l0.forearm*.3,.041],[0,l0.forearm,.0305])],[u,f]=[`hip`,`shoulder`].map(n=>({kind:t.limbs?.[n+e]??a_[n+e],end:d_(n+e,t.limbs)})),g=({kind:e,end:t})=>e===`leg`?s(t):l(t),_=f.kind===`leg`?[.066,.078]:[.055,.052];d.push(c(`spineB`,[l0.spineB-mg.back-.01,.006,i*.086],[l0.spineB-mg.back-.115,-.008,i*.09],.031,.026,1,.06),c(`spineB`,[.205,-.03,i*.055],[l0.spineB-mg.back,-mg.down+.012,i*(mg.z-.004)],..._,1),...g(u),...g(f),...[u,f].flatMap(({kind:e,end:t})=>p(e,t,i)));let v=(e,t,i,a)=>{for(let{root:o,joints:s,skinRadius:c}of h0(n,t,i))e.push(q(o,s[0],a+.002,a,{k:.012,segment:r(m0[t]+i)})),s.slice(1).forEach((n,a)=>e.push(q(s[a],n,a?c:c+.001,c-a*5e-4,{k:.006,segment:r(t+i)})));return{join:.02,volumes:e}},y=e=>{let t=[...o(`hand${e}`,.012,[0,0,.0285],[0,.03,.021])],i=g0(n,e);return[.0145,.0128,.0116].forEach((n,a)=>t.push(q(i[a],i[a+1],n,n-.0015,{k:.01,segment:r(`hand${e}`)}))),v(t,`fingers`,e,.0125)},b=e=>v([...o(`foot${e}`,.02,[.004,.004,.035],[.051,-.009,.0325]),...o(`foot${e}`,.02,[.002,.01,.034],[.012,.045,.03,.003],[.006,.075,.025])],`toes`,e,.0155);m.push(...[f,u].map(({kind:e,end:t})=>e===`leg`?b(t):y(t)))}let g={segment:r(`skull`)},_=e=>o(`skull`,e),v=(e,t)=>h1(_(e),t,g),y=(e,t,n,r)=>q(_(e),_(t),n,r,g),b=[v([.085,.046,0],[.095,.078,.076]),y([.124,-.002,0],[.128,-.055,0],.052,.046),y([.13,-.078,0],[.06,-.05,0],.032,.04),y([.158,-.082,0],[.15,-.055,0],.0215,.026),y([.173,.02,0],[.19,-.016,0],.0095,.0125),...v1(e=>[y([.147,-.01,e*.05],[.104,-.008,e*.056],.02,.0155),y([.152,-.082,e*.014],[.088,-.06,e*.043],.0195,.0178),v([.066,0,e*.076],[.024,.036,.018])])],x=gy(e).map(e=>{let{at:i,axis:a}=vy(e,n,t),o=e=>i.map((t,n)=>t+a[n]*e),{join:s,wide:c,below:l,aside:u=1}={...py,...my[e]};return{join:s,volumes:[q(o(-l),o(py.above),c,c-.002,{scale:[1,a[1]>.9?.6:1,u],segment:r(_y(e,t))})]}}),S=e=>{let t=([t,n,r],i)=>[t,Math.max(n,i*m1(e,1)+y0),r];return e.cut?e:{...q(t(e.a,e.ra),t(e.b,e.rb),e.ra,e.rb,e),knob:e.knob}};return[{join:.03,volumes:d},{join:b0,volumes:b,frame:o1(i(`skull`))},...m,...x].map(e=>({...e,volumes:e.volumes.map(S)}))}var y0=.0015,b0=.022,x0=.022,S0=.05,C0=.07,w0=.034,T0=[.009,.021],E0=.04;function ev({position:e,normal:t},n,r){let[,...i]=r,a=E0*Math.sqrt(.75)+2*T0[1]+.06,o=new Map,s=(e,t,n)=>{let s=[e,t,n].map(e=>Math.floor(e/E0)),c=s.join();if(!o.has(c)){let[e,t,n]=s.map(e=>(e+.5)*E0),l=r=>r.map(r=>({...r,volumes:r.volumes.filter(r=>y1(r,e,t,n)<a)})).filter(({volumes:e})=>e.length);o.set(c,[l(r),l(i)])}return o.get(c)};for(let r=0;r<e.length;r+=3){if(!n[r/3])continue;let[i,a,o]=[e[r],e[r+1],e[r+2]],[c,l]=s(i,a,o),u=l.length?Sg(S1(l,i,a,o)/.045,.25,1):1,[d,f,p]=[0,0,0];for(let e of T0){let t=e*u,n=S1(c,i+t,a,o)-S1(c,i-t,a,o),r=S1(c,i,a+t,o)-S1(c,i,a-t,o),s=S1(c,i,a,o+t)-S1(c,i,a,o-t),l=Math.hypot(n,r,s)||1;d+=n/l,f+=r/l,p+=s/l}let m=Math.hypot(d,f,p)||1;t[r]=d/m,t[r+1]=f/m,t[r+2]=p/m}}function tv(e){let{frame:t}=e.find(e=>e.frame);return(...e)=>{let[n,r,i]=f1(t,e);return fh(r*1e3,-n*1e3,i*1e3)}}var nv=.03;function rv(e,t){let n=n0(e,t,tv(e));for(let e=1;e<n.position.length;e+=3)n.position[e]=Math.max(n.position[e],y0);let r=e.flatMap(e=>e.volumes).filter(e=>!e.cut&&!e.knob),i=n.position.length/3,a=new Float32Array(i*3),o=new Uint16Array(i*4),s=new Float32Array(i*4),c=Math.max(...r.map(e=>e.segment))+1,l=e[1].volumes[0].segment,{frame:u}=e[1],d=l-2,f=new Set(e[0].volumes),p=new Uint8Array(i),m=new Float64Array(c),h=[0,0,0],g=new Map,_=(e,t,n)=>{let i=[e,t,n].map(e=>Math.floor(e/nv)),a=(i[0]*1024+i[1])*1024+i[2],o=g.get(a);if(!o){let e=r.map(e=>y1(e,...i.map(e=>(e+.5)*nv)));m.fill(1/0),r.forEach((t,n)=>{m[t.segment]=Math.min(m[t.segment],e[n])}),g.set(a,o=r.filter((t,n)=>e[n]<=m[t.segment]+nv*Math.sqrt(3)));let[t,n,s]=f1(u,i.map(e=>(e+.5)*nv));o.bone=r0.map(({join:e,volumes:r})=>({join:e,volumes:r.filter(e=>y1(e,n,-t,s)<.064)}))}return o};for(let e=0;e<i;e++){let[t,r,i]=[n.position[e*3],n.position[e*3+1],n.position[e*3+2]],g=_(t,r,i);m.fill(1/0);let v=null,y=1/0;for(let e of g){let n=y1(e,t,r,i);n<m[e.segment]&&(m[e.segment]=n),n<y&&([y,v]=[n,e])}if(y1(v,t,r,i,h),v.segment===l){let[n,o,s]=f1(u,[t,r,i]),c=Math.min(1,Math.min(w0,S1(g.bone,o,-n,s)*1.15+.005)/Math.hypot(t-h[0],r-h[1],i-h[2]));a.set([xg(t,h[0],c),xg(r,h[1],c),xg(i,h[2],c)],e*3)}else a.set(h,e*3);p[e]=+!!f.has(v),m[l]-=S0*(1-Cg(0,.035,m[l])),m[d]-=C0*(1-Cg(0,.035,m[d])),y=Math.min(y,m[l],m[d]);let b=0;for(let t=0;t<4;t++){let n=0;for(let e=1;e<c;e++)m[e]<m[n]&&(n=e);let r=Math.exp((y-m[n])/x0);m[n]=1/0,o[e*4+t]=n,s[e*4+t]=r,b+=r}for(let t=0;t<4;t++)s[e*4+t]/=b;if(v.segment!==l)continue;let[x,S,C]=f1(u,[t,r,i]),[w,T]=lm(S*1e3,-x*1e3,C*1e3);if(w+T<.004)continue;let E=Math.max(w,T);for(let t=0;t<3;t++)s[e*4+t]*=(1-E)/(1-s[e*4+3]);o[e*4+3]=c+(C<0?0:2)+(w>=T?0:1),s[e*4+3]=E}return ev(n,p,e),{...n,core:a,skinIndex:o,skinWeight:s}}var iv=e=>JSON.stringify([i1(e),gy(e)]),av=[[.05,.4],[.14,.35],[.28,.25]],ov=58*rg,sv=[[0,0,1,.28],...[[1,0],[-1,0],[0,1],[0,-1]].map(([e,t])=>[e*Math.sin(ov),t*Math.sin(ov),Math.cos(ov),.18])],cv=.08,lv=.03,uv=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];function dv({position:e,normal:t},n){let r=[{join:n[0].join,volumes:n[0].volumes.filter(e=>!e.knob)},{join:n[1].join,volumes:[n[1].volumes[0]]}],i=new Map,a=e=>{let t=e.map(e=>Math.floor(e/cv)),n=(t[0]*1024+t[1])*1024+t[2];if(!i.has(n)){let[e,a,o]=t.map(e=>(e+.5)*cv),s=r.map(({volumes:t})=>t.map(t=>y1(t,e,a,o)));i.set(n,av.map(([e])=>{let t=Math.min(2*e,.35)+cv*Math.sqrt(.75)+.03;return r.map(({join:e,volumes:n},r)=>({join:e,volumes:n.filter((e,n)=>s[r][n]<t)})).filter(({volumes:e})=>e.length)}))}return i.get(n)},{frame:o}=n[1],s=new Map,c=(e,t,n)=>{let r=(e*1024+t)*1024+n,i=s.get(r);return i||s.set(r,i=uv.map(r=>u([e*lv,t*lv,n*lv],r))),i},l=(e,t)=>{let n=e.map(e=>Math.floor(e/lv)),r=e.map((e,t)=>e/lv-n[t]),i=0;for(let e of E1){let a=e.reduce((e,t,n)=>e*(t?r[n]:1-r[n]),1),o=c(n[0]+e[0],n[1]+e[1],n[2]+e[2]);for(let e=0;e<3;e++)i+=a*t[e]*t[e]*o[e*2+ +(t[e]<0)]}return i};return new Float32Array(e.length/3).map((n,r)=>{let i=[e[r*3],e[r*3+1],e[r*3+2]],a=[t[r*3],t[r*3+1],t[r*3+2]],s=1-Cg(5e-4,.02,x1(o,...i));return 1-(s>=1?l(i,a):s<=0?u(i,a):xg(u(i,a),l(i,a),s))});function u([e,t,n],r){let i=c1(l1(r,Math.abs(r[1])<.7?[0,1,0]:[1,0,0])),o=l1(r,i),s=a([e,t,n]),c=0;for(let[a,l,u,d]of sv){let f=r[0]*u+i[0]*a+o[0]*l,p=r[1]*u+i[1]*a+o[1]*l,m=r[2]*u+i[2]*a+o[2]*l;for(let r=0;r<av.length;r++){let[i,a]=av[r],o=S1(s[r],e+f*i,t+p*i,n+m*i)/(i*u);o<1&&(c+=d*a*(1-Math.max(0,o)))}}return c}}var fv={size:48,clouds:{cells:8,steepest:2.4},cells:{cells:10,steepest:5}};function pv(e,{cells:t,steepest:n}){let{size:r}=fv,i=new Uint8ClampedArray(r**3*4),a=127.5*r/t/2/n,o=Int32Array.from({length:r+2},(e,t)=>(t+r-1)%r);for(let t=0,n=0;t<r;t++){let[s,c]=[o[t]*r*r,o[t+2]*r*r];for(let l=0;l<r;l++){let[u,d]=[o[l]*r,o[l+2]*r];for(let f=0;f<r;f++,n+=4){let p=t*r*r+l*r;i[n]=127.5+a*(e[p+o[f+2]]-e[p+o[f]]),i[n+1]=127.5+a*(e[t*r*r+d+f]-e[t*r*r+u+f]),i[n+2]=127.5+a*(e[c+l*r+f]-e[s+l*r+f]),i[n+3]=255*e[p+f]}}}return new Uint8Array(i.buffer)}var mv=null;function hv(){if(mv)return mv;let{size:e}=fv,t=7,n=()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/2**32,r=fv.clouds.cells,i=Float64Array.from(Array.from({length:r**3},()=>c1([n()-.5,n()-.5,n()-.5])).flat()),a=e=>e*e*e*(e*(e*6-15)+10),o=new Float32Array(e**3);for(let t=0,n=0;t<e;t++)for(let s=0;s<e;s++)for(let c=0;c<e;c++,n++){let[l,u,d]=[(c+.5)*r/e,(s+.5)*r/e,(t+.5)*r/e],[f,p,m]=[Math.floor(l),Math.floor(u),Math.floor(d)],h=0;for(let e=0;e<8;e++){let[t,n,o]=[e&1,e>>1&1,e>>2],s=(((m+o)%r*r+(p+n)%r)*r+(f+t)%r)*3,[c,g,_]=[l-f-t,u-p-n,d-m-o];h+=a(1-Math.abs(c))*a(1-Math.abs(g))*a(1-Math.abs(_))*(i[s]*c+i[s+1]*g+i[s+2]*_)}o[n]=.5+.72*h}let s=fv.cells.cells,c=Float64Array.from({length:s**3*3},()=>.1+.8*n()),l=new Float32Array(e**3);for(let t=0,n=0;t<e;t++)for(let r=0;r<e;r++)for(let i=0;i<e;i++,n++){let[a,o,u]=[(i+.5)*s/e,(r+.5)*s/e,(t+.5)*s/e],[d,f,p]=[Math.floor(a),Math.floor(o),Math.floor(u)],m=9,h=9;for(let e=p-1;e<p+2;e++)for(let t=f-1;t<f+2;t++)for(let n=d-1;n<d+2;n++){let r=(((e+s)%s*s+(t+s)%s)*s+(n+s)%s)*3,i=n+c[r]-a,l=t+c[r+1]-o,d=e+c[r+2]-u,f=i*i+l*l+d*d;f<m?(h=m,m=f):f<h&&(h=f)}l[n]=Cg(0,.42,Math.sqrt(h)-Math.sqrt(m))}return mv={clouds:pv(o,fv.clouds),cells:pv(l,fv.cells)}}var gv=.52;function _v({position:e,normal:t,core:n,skinIndex:r},i){let a=i1(i),{segments:o}=a1({..._0,build:i,plan:a}),s=e=>o.find(t=>t.id===e),c=({start:e,end:t,length:n})=>t.map((t,r)=>(t-e[r])/n),l=[],u=(e,t,n,{at:r=t.start,fold:i=1,dense:a=1,blood:o=0,rough:s=0,still:u=.35,near:d=n*1.7})=>{let[f,p]=[c(e),c(t)],m=Math.acos(Sg(s1(f,p),-1,1))/rg;l.push({at:r,axis:c1(f.map((e,t)=>e+p[t])),inward:m>4?c1(p.map((e,t)=>e-f[t])):null,angle:m,reach:n,fold:i,dense:a,blood:o,rough:s,still:u,near:d})},[d,f,p,m]=[`spineA`,`spineB`,`neck`,`skull`].map(s);u(d,f,.07,{fold:.8,still:.05,near:.2}),u(f,p,.05,{fold:.9,still:.15,near:.12}),u(p,m,.03,{fold:.7,still:.1,near:.075});let h=i_.map(e=>{let t=a.limbs?.[e]??a_[e],n=d_(e,a.limbs),r=(t===`leg`?[`femur`,`tibia`,`foot`,`toes`]:[`humerus`,`forearm`,`hand`,`fingers`]).map(e=>s(e+n)),i=t!==a_[e],[c,l,p,m]=r,h=t===`leg`;u(e.startsWith(`hip`)?d:{...f},c,h?.075:.05,{fold:i?1:.55,still:i?.75:.12,blood:i?.55:.15,near:h?.15:.1}),u(c,l,h?.05:.038,{blood:.8,rough:.9,still:.6}),u(l,p,h?.03:.022,{blood:.3,rough:.4,still:.32,dense:1.4,near:h?.06:.045}),u(p,m,.018,{blood:.5,rough:.5,still:.5,dense:1.6,near:.045});let g=h0(o,h?`toes`:`fingers`,n).map(({joints:e,skinRadius:t})=>({all:e,r:t})),_=o1(m),v=e.endsWith(`L`)?-1:1,y=g.map(({all:e,r:t},n)=>({all:e,r:t*(h?n?.82:1:.95),up:_.x.map(e=>-e)}));if(!h){let e=o1(p);y.push({all:g0(o,n),r:.0112,up:c1(e.x.map((t,n)=>-t*.75-e.z[n]*v*.65))})}for(let{all:e,r:t}of y)e.slice(1,-1).forEach((n,r)=>{let i=(e,t)=>({start:e,end:t,length:Math.hypot(...t.map((t,n)=>t-e[n]))});u(i(e[r],n),i(n,e[r+2]),t*.75,{at:n,blood:.75,rough:.7,still:.8,dense:2.6,near:t*1.6})});return{bones:r,leg:h,side:v,nails:y.map(({all:e,r:t,up:n})=>{let[r,i]=e.slice(-2),a=c1(i.map((e,t)=>e-r[t])),o=c1(n.map((e,t)=>e-a[t]*s1(n,a)));return{last:Math.hypot(...i.map((e,t)=>e-r[t])),tip:i,r:t,along:a,over:o,across:l1(a,o)}}),frame:_}}),g=o.map(e=>h.findIndex(({bones:t})=>t.includes(e))),_=o1(m),v=o1(f),y=e.length/3,[b,x,S]=[new Uint8Array(y*4),new Uint8Array(y*4),new Uint8Array(y*4)],[C,w]=[new Float32Array(y*4),new Float32Array(y*3)],T=e=>Math.round(255*Sg(e,0,1)),E=Float64Array.from(l.flatMap(({at:e,near:t})=>[...e,(t*1.6)**2])),D=o.map(({bone:e})=>[`hand`,`foot`,`fingers`,`toes`].includes(e)),O=o.map(c);for(let i=0;i<y;i++){let a=[e[i*3],e[i*3+1],e[i*3+2]],s=[t[i*3],t[i*3+1],t[i*3+2]],c=o[r[i*4]],{bone:u}=c,d=h[g[r[i*4]]],f=Math.hypot(a[0]-n[i*3],a[1]-n[i*3+1],a[2]-n[i*3+2]),[p,m,y,k,A,j,M,N]=[0,0,.3,0,0,0,0,0],[P,ee,te]=d?[0,0,0]:f1(_,a).map(e=>e*1e3),F=d?1/0:uh(ee,-P,te),I=null;for(let e=F<3?l.length:0;e<l.length;e++){let t=a[0]-E[e*4],n=a[1]-E[e*4+1],r=a[2]-E[e*4+2],i=t*t+n*n+r*r;if(i>E[e*4+3])continue;let o=l[e],s=Math.sqrt(i),c=[t,n,r],u=s1(c,o.axis),d=c.map((e,t)=>e-o.axis[t]*u),f=o.inward?s1(c1(d),o.inward):0,h=Sg(o.angle/75,0,1),g=Math.exp(-((u/o.reach)**2))*(1-Cg(o.near,o.near*1.6,s)),_=g*o.fold*(Math.max(0,f)*h*1.1+(f>0?1-f:1)*o.still*(1-.75*h));(!I||_>I.folds)&&(I={folds:_,joint:o,along:u});let v=.25+.75*Cg(-.3,.8,-f),b=Math.exp(-((s/(o.reach*1.5))**2))*v;p=Math.max(p,b*o.blood),y=Math.max(y,b*o.rough),m+=g*h*.35*Math.max(0,-f-.55)}if(I&&I.folds>.02){let{joint:e,along:t,folds:n}=I;A=n,C.set([...e.axis.map(t=>t*e.dense),t*e.dense],i*4)}else{let e=O[r[i*4]];C.set([...e,s1(e,a)],i*4);let t=s1(a.map((e,t)=>e-c.start[t]),e)/c.length;j=({forearm:.75,hand:1,foot:.9,tibia:.55,humerus:.35,femur:.25}[u]??0)*Cg(.02,.2,t)*(1-Cg(.8,.98,t))*(I?1-Cg(0,.02,I.folds):1)}if(w.set([-9,0,0],i*3),d){let e=Sg(-d.side*s[2],0,1);if(m+=.6*Cg(.25,.9,e),M=.35*(1-e),D[r[i*4]]){let e=Cg(.2,.8,s1(s,d.frame.x));y=Math.max(y,.45,e),m+=.4*e,j*=1-e,k=1-Cg(.011,.021,f),p=Math.max(p,.3+.35*k);let t=1/0;for(let{last:e,tip:n,r,along:o,over:s,across:c}of d.nails){let l=[a[0]-n[0],a[1]-n[1],a[2]-n[2]],u=Sg(s1(l,o),-e,0),d=Math.hypot(l[0]-o[0]*u,l[1]-o[1]*u,l[2]-o[2]*u);d>=t||(t=d,w.set([s1(l,o)/r,s1(l,c)/r,s1(l,s)/r],i*3))}}}else{let[e,,t]=f1(v,a);m+=.35*Cg(-.2,.9,s1(s,v.x)),M=.5*Cg(.1,.9,-s1(s,v.x)),y=.2,!u.startsWith(`tail`)&&u!==`skull`&&e<0&&(p=Math.max(p,.25*Math.exp(-((t/.018)**2)))),k=u===`tailC`?.5*(1-Cg(.012,.03,f)):0;let n=Math.max(1-Cg(3,24,F),.7*(1-Cg(20,120,F)));if(n>0){let e=_h(ee,-P,te);y=xg(y,.08,n),M=xg(M,.55,n),m*=1-n,p=xg(p,e.blood,n),k=Math.max(k,e.thin),N=e.oil,A*=1-.8*n,S.set([T(n),T(e.cold*n),T(e.lip),T(Math.max(e.brow,e.hair*gv*n))],i*4),N*=1-e.hair}}b.set([T(p),T(m),T(y),T(k)],i*4),x.set([T(A),T(j),T(M),T(N)],i*4)}return{marks:b,depth:x,looks:S,line:C,nail:w}}function vv(e,t,n=e=>e){let r=v0(e),i=n(rv(r,t)),[a,o]=[dv(i,r),_v(i,e)],{frame:s}=r[1];for(let e=0;e<a.length;e++){let t=o.looks[e*4]/255;if(!t)continue;let[n,r,c]=f1(s,i.position.subarray(e*3,e*3+3)),l=i.normal.subarray(e*3,e*3+3);a[e]*=xg(1,tg(r*1e3,-n*1e3,c*1e3,[s1(l,s.y),-s1(l,s.x),s1(l,s.z)]),t)}return{...i,open:a,...o}}function yv({build:e,light:t=!1,cell:n=t?.0095:.0075}={}){let r=t?1.4:1,i={skull:i0(.0026*r),hair:wh(t?.6:1),pelvis:n0(a0,.0045*r),blades:n0(s0,.004*r),breastbone:n0(c0,.004*r),limbs:Object.fromEntries(Object.entries(u0).map(([e,t])=>[e,n0(t,(e===`hand`?.0028:.004)*r)]))};if(!t)return{stance:iv(e),flesh:vv(e,n),pores:hv(),...i};let{segments:a}=a1({..._0,build:e}),o=(e,t,n)=>sp(e,op({...e,keep:t,error:n}));return{stance:iv(e),flesh:vv(e,n,e=>o(e,.34,.004)),pores:hv(),ready:Object.fromEntries(a.map(e=>{let{index:t,attributes:{position:n,normal:r}}=oy(e,i,a);return[e.id,o({position:n.array,normal:r.array,index:t.array},.12,.006)]}))}}var bv=`human-meshes`;function xv(e={}){return new Promise((t,n)=>{let r=new Worker(new URL(new URL(`human-BDsa1qxV.js`,import.meta.url).href,``+import.meta.url),{type:`module`,name:bv});r.onmessage=({data:e})=>{r.terminate(),t(e)},r.onerror=e=>{r.terminate(),n(Error(e.message||`The human could not be built`))},r.postMessage(e)})}function Sv({position:e,normal:t,index:n}){let r=new St;return r.setAttribute(`position`,new dt(e.slice(),3)),r.setAttribute(`normal`,new dt(t.slice(),3)),r.setIndex(new dt(n.slice(),1)),r}function Cv(e){for(let t of e)t.deleteAttribute(`uv`);return bf(e)}var wv=e=>e.rotateZ(Math.PI/2),Tv=new H(0,1,0);function Ev(e,t,n,r=n,{knobs:i=!1,flat:a=1,sides:o=9}={}){let s=new H(...e),c=new H(...t).sub(s),l=c.length(),u=new ht((i?[[0,0],[.8,.02],[1,.09],[.86,.18],[.6,.34],[.56,.55],[.68,.76],[.96,.88],[.86,.97],[0,1]]:[[0,0],[.7,.03],[1,.12],[1,.88],[.7,.97],[0,1]]).map(([e,t])=>new Et(e*xg(n,r,t),t*l)),o);return u.scale(1,1,a),u.applyQuaternion(new ue().setFromUnitVectors(Tv,c.normalize())),u.translate(...e)}function ey(e,t,{r0:n,r1:r=n,spine:i,lean:a=0,wide:o=2,below:s=0,first:c=0}){let l=[],u=e/t;for(let d=c;d<t;d++){let c=(d+.5)/t,f=c*e,p=xg(n,r,c),m=p/n;l.push(Ev([f-u*.45,0,0],[f+u*.45,0,0],p,p,{knobs:!0,sides:14})),l.push(Ev([f,p*.6,0],[f-a*m,p+i*m,0],p*.36,p*.3,{sides:7}));for(let e of[-1,1])l.push(Ev([f,p*.55,0],[f-a*.2,p*.75,e*p*o],p*.3,p*.22,{sides:7}));s&&l.push(Ev([f-u*.4,-p*.6,0],[f-u*.4-a*m,-p-s*m,0],p*.3,p*.2,{sides:7}))}return l}var ty=[[.056,.094,.24],[.083,.112,.215],[.102,.124,.196],[.115,.133,.176],[.123,.141,.157],[.128,.149,.138],[.131,.151,.12],[.132,.144,.096],[.129,.132,.07],[.122,.112,.044],[.11,.07,.012],[.085,.028,-.004]];function ny(){let e=[];return ty.forEach(([t,n,r],i)=>{let a=cg.spineB*(1-(i+.5)/12),o=i>9;for(let s of[-1,1]){let c=[[a,.004,s*.012],[a-.008,.021,s*t*.36],[xg(a,r,.25),.006,s*t*.8],[xg(a,r,.55),-n*.42,s*t],...o?[[r,-n,s*t*.92]]:[[xg(a,r,.9),-n*.84,s*t*.72],i<7?[r,-n,s*.017]:[r+.03,-n-.005,s*t*.36]]],l=new V(new pt(c.map(e=>new H(...e))),26,.0052,7);e.push(l)}}),e}function ry(){let e=[];for(let[t,n,r]of[[-.0462,.1205,1],[-.0572,.1165,.92]])for(let i=0;i<14;i++){let a=(i-6.5)/6.5*1.35,o=Math.abs(a)>.75,s=new he(1,9,7);s.scale((o?.0046:.0032)*r,(o?.0052:.0066)*r,.0037*r),s.rotateY(-a),e.push(s.translate(n+.046*Math.cos(a)*r,t,.029*Math.sin(a)*r))}return e}function iy({position:e,normal:t,index:n}){let r=e=>e.map((e,t)=>t%3==2?-e:e),i=n.slice();for(let e=0;e<i.length;e+=3)[i[e+1],i[e+2]]=[i[e+2],i[e+1]];return{position:r(e),normal:r(t),index:i}}var ay={tailA:{count:7,r0:.021,r1:.016,spine:.05,lean:.022,wide:2.6,below:.04},tailB:{count:9,r0:.0155,r1:.0105,spine:.034,lean:.018,wide:2,below:.028},tailC:{count:9,r0:.01,r1:.005,spine:.014,lean:.01,wide:1.4,below:.01}};function oy(e,t,n){let{id:r,bone:i}=e;if(i===`skull`)return wv(Cv([Sv(t.skull),...ry()]));if(i===`neck`)return wv(Cv(ey(l0.neck,7,{r0:.0125,r1:.011,spine:.016,lean:.006,wide:2})));if(i===`spineA`)return wv(Cv([Sv(t.pelvis),...ey(l0.spineA,5,{r0:.022,r1:.02,spine:.026,lean:.004,wide:1.9})]));if(i===`spineB`)return wv(Cv([Sv(t.blades),Sv(t.breastbone),...ny(),...ey(l0.spineB,12,{r0:.0185,r1:.0135,spine:.028,lean:.018,wide:1.6})]));if(ay[i]){let{count:t,...n}=ay[i];return Cv(ey(e.length,t,{...n,lean:-n.lean})).rotateX(Math.PI).rotateZ(Math.PI/2)}let a=r.slice(i.length),o=t.limbs[i]&&Sv(r.endsWith(`L`)?iy(t.limbs[i]):t.limbs[i]);if(![`hand`,`foot`,`fingers`,`toes`].includes(i))return o;let s=[];if(i===`hand`||i===`foot`){for(let{root:e,joints:t,boneRadius:r}of h0(n,i===`hand`?`fingers`:`toes`,a))s.push(Ev(e,t[0],r*1.02,r*1.12,{knobs:!0}));i===`hand`&&g0(n,a).forEach((e,t,n)=>t&&s.push(Ev(n[t-1],e,p0[t-1][3],p0[t][3],{knobs:!0})))}else for(let{joints:e,boneRadius:t}of h0(n,i,a))e.slice(1).forEach((n,r)=>s.push(Ev(e[r],n,t*(1-r*.12),t*(.92-r*.14),{knobs:!0})));let c=sy(n.find(e=>e.id===r)).invert();for(let e of s)e.applyMatrix4(c);return Cv(o?[o,...s]:s)}function sy(e){let{origin:t,x:n,y:r,z:i}=o1(e),a=e=>new H(...e);return new be().makeBasis(a(n),a(r),a(i)).setPosition(a(t))}var cy=.125,ly=[.55,.22,1],uy=[.18,.98,0],dy=[-.75,.66,0],fy=[.5,.86,0],py={below:.014,above:-.002,wide:.0185,join:.016},my={nose:{on:`skull`,spike:`spikeNose`,wide:.013,aside:1.24,below:.006,join:.011,seat:e=>[d1(e,[-.0103,.1738,0]),u1(e,[-.86,.5,0])]},brow:{on:`skull`,spike:`spikeBrow`,wide:.0115,join:.016,seat:e=>[d1(e,[-.055,.1725,0]),u1(e,[-.7,.71,0])]},back:{on:`spineB`,spike:`spikeBack`,seat:(e,t)=>{var n;return t===`side`?(n=Math.sign(e.z[1]),[d1(e,[-.003,.06,.131*n]),u1(e,[-.25,-.3,.92*n])]):[d1(e,[-.062,.06,.03]),t===`upright`?dy:u1(e,[-.95,-.3,0])]}},tailTip:{on:`tailC`,spike:`spikeTail`,seat:e=>[d1(e,[.012,e.length-.006,0]),dy]},thumbL:{on:`handL`,spike:`spikeL`,seat:e=>[d1(e,[-.006,.088,-.055*e.side]),uy]},thumbR:{on:`handR`,spike:`spikeR`,seat:e=>[d1(e,[-.006,.088,-.055*e.side]),uy]},heel:{on:`footR`,spike:`spikeHeel`,out:.009,seat:(e,t)=>t===`heap`&&e.x[1]<-.8?[d1(e,[.034,-.03,0]),dy]:[d1(e,[.06,-.016,.004]),t===`heap`?e.y[1]>.5?fy:[-.35,.94,0]:[-.8,.6,0]]}},hy={away:.8,up:.42,ahead:.42},gy=e=>[...new Set(Eg(e).spikes.filter(e=>my[e]))],_y=(e,{limbs:t})=>t?.[e]?(e===`heel`?`foot`:`hand`)+d_(t[e],t):my[e].on;function vy(e,t,n,r=!1){let i=t.find(t=>t.id===_y(e,n)),a={...o1(i),length:i.length,side:i.id.endsWith(`L`)?-1:1},[o,s]=my[e].seat(a,n.rolls?`side`:n.stance),c=r&&e.startsWith(`thumb`)?function(e){let t=e.z.map(t=>-e.side*t);return c1([0,1,2].map(e=>t[e]*hy.away+[hy.ahead,hy.up,0][e]))}(a):c1(s);return{at:o.map((t,n)=>t+c[n]*(my[e].out??0)),axis:c}}var yy={fours:[-.42,.2],upright:[.62,.12],heap:[.86,.04]},by=24*rg,xy=[[0,0],[0,16.6],[3.9,12.9],[6.7,19.2],[9.4,18],[6.7,11.9],[12,11.9]];function Sy(e=cy){let t=new Et(8.05,18.6),n=t.clone().negate().normalize(),r=e/t.length(),i=xy.map(([e,i])=>{let a=new Et(e,i).sub(t).multiplyScalar(r);return new Et(-n.y*a.x+n.x*a.y,n.x*a.x+n.y*a.y)}),a=(e,t)=>new m(new C(i),{depth:e,bevelEnabled:!0,bevelThickness:.0015,bevelSize:t,bevelOffset:0,bevelSegments:2}).translate(0,0,-e/2);return{rim:a(.006,.0045),face:a(.0105,5e-4)}}var Cy={wide:.325,line:.0185,ridges:[[.272,.445,.5,-152,112],[.272,.445,.5,128,172],[.207,.375,.485,-106,158],[.207,.375,.485,-160,-124],[.142,.3,.465,-158,96],[.142,.3,.465,116,150],[.08,.222,.45,-100,146],[.022,.13,.42,-150,20]]};function wy(e=cy){let t=([t,n,r,i,a],o=32)=>Array.from({length:o+1},(s,c)=>{let l=(i+(a-i)*c/o)*rg;return new Et(t*Math.sin(l),r+n*Math.cos(l)).multiplyScalar(e)}),n=t=>{let n=Cy.line*e,r=[[],[]];t.forEach((e,i)=>{let a=t[Math.min(i+1,t.length-1)].clone().sub(t[Math.max(i-1,0)]).setLength(n);r[0].push(new Et(e.x-a.y,e.y+a.x)),r[1].unshift(new Et(e.x+a.y,e.y-a.x))});let i=(e,t)=>Array.from({length:5},(n,r)=>t.clone().rotateAround(e,-Math.PI*(r+1)/6));return new C([...r[0],...i(t.at(-1),r[0].at(-1)),...r[1],...i(t[0],r[1].at(-1))])},r=Cy.ridges.map(e=>n(t(e))),i=(e,t,n)=>new m(e,{depth:t,bevelEnabled:!0,bevelThickness:.0015,bevelSize:n,bevelOffset:0,bevelSegments:2}).translate(0,0,-t/2);return{rim:i(new C(t([Cy.wide,.5,.5,-180,180],48).slice(0,-1)),.006,.002),face:i(r,.0105,5e-4)}}var Ty=[.12,.3],Ey=.1,e2=`
  vFront = uGrow * 1.6 - aDelay * 0.6;
  float grown = smoothstep(0.0, 1.0, clamp(vFront, 0.0, 1.0));
  vec3 transformed = mix(aCore, position, grown);
`,t2=e=>e.toFixed(5),n2=`
  uniform highp sampler3D uClouds;
  uniform highp sampler3D uCells;
  // The blocks lie askew in the body, so that their repeats never line up on the skin.
  const mat3 ASKEW = mat3(0.71131, 0.40727, -0.57287, -0.24440, 0.90748, 0.34169, 0.65902, -0.10303, 0.74503);
  // Both give the slope for every step of one cell, and the value 0..1; fine is how many cells fit in a pixel.
  vec4 clouds(vec3 p, float fine) {
    vec4 s = textureLod(uClouds, p * ${t2(1/fv.clouds.cells)}, log2(fine * ${t2(fv.size/fv.clouds.cells)}));
    return vec4(s.xyz * ${t2(2*fv.clouds.steepest)} - ${t2(fv.clouds.steepest)}, s.w);
  }
  vec4 cells(vec3 p, float fine) {
    vec4 s = textureLod(uCells, p * ${t2(1/fv.cells.cells)}, log2(fine * ${t2(fv.size/fv.cells.cells)}));
    return vec4(s.xyz * ${t2(2*fv.cells.steepest)} - ${t2(fv.cells.steepest)}, s.w);
  }
  // Too small to draw: fades out.
  float drawn(float fine) { return 1.0 - smoothstep(0.3, 0.75, fine); }
`,r2=`
  varying vec3 vRest;
  varying float vOpen;
  varying vec4 vMarks;
  varying vec4 vDepth;
  varying vec4 vLine;
  varying vec3 vNail;
  varying vec4 vLooks;
  varying vec3 vHead;
`,i2=`
  float pixel = max(1e-5, sqrt(length(dFdx(vRest)) * length(dFdy(vRest))));
  float blood = vMarks.x;
  float pale = vMarks.y;
  float rough = vMarks.z;
  float sun = vDepth.z;
  float face = vLooks.x; // calmer than the rest: finer pores, fewer spots
  float lip = vLooks.z;

  // Everything below is reckoned askew, and only the slope is turned back at the end.
  vec3 rest = ASKEW * vRest;
  float lipLine = 0.0;

  // Flesh is nowhere quite even: lumps the size of an egg, of a cherry, of a lentil.
  vec4 broad = clouds(rest * 7.0, pixel * 7.0);
  vec4 lumps = clouds(rest * 26.0 + 3.1, pixel * 26.0);
  vec4 small = clouds(rest * 78.0 + 7.7, pixel * 78.0);
  slope += lumps.xyz * (26.0 * 0.0016 * (1.0 - 0.8 * face)) + small.xyz * (78.0 * mix(0.0003, 0.0005, rough) * drawn(pixel * 78.0) * (1.0 - 0.6 * face));

  float fold = vDepth.x * smoothstep(0.2, 0.62, lumps.w * 0.6 + broad.w * 0.4);

  // The plates of the skin, coarse on knees and soles, fine on the face, and the pores between them.
  float plates = 0.7;
  float fine = 0.7;
  float shown = drawn(pixel * 190.0) * smoothstep(0.12, 0.7, rough);
  if (shown > 0.0) {
    vec4 c = cells(rest * 190.0 + broad.xyz, pixel * 190.0);
    slope += c.xyz * (190.0 * 0.00019 * shown);
    plates = mix(0.7, c.w, shown);
  }
  shown = drawn(pixel * 400.0);
  if (shown > 0.0) {
    vec4 c = cells(rest * 400.0 + 1.7, pixel * 400.0);
    slope += c.xyz * (400.0 * mix(0.00012, 0.00017, rough) * shown * (1.0 - 0.86 * face));
    fine = mix(0.7, c.w, shown * (1.0 - 0.94 * face));
  }
  float pores = drawn(pixel * 950.0) * face * (1.0 - lip);
  if (pores > 0.0) {
    vec4 c = cells(rest * 950.0 + 4.1 + small.xyz * 0.3, pixel * 950.0);
    slope += c.xyz * (950.0 * 0.000022 * pores * mix(0.7, 1.5, vDepth.w));
  }
  // The lips have fine lines from top to bottom.
  if (lip > 0.01) {
    vec4 c = clouds(vec3(vHead.z * 900.0, vHead.y * 120.0, 3.0), pixel * 900.0);
    lipLine = c.x * lip * drawn(pixel * 900.0);
  }

  // Folds across a joint. They run around the limb, never quite straight and never evenly apart.
  float line = 0.0;
  vec3 axis = ASKEW * vLine.xyz;
  float dense = max(length(axis), 0.2);
  axis /= dense;
  vec3 across = rest - axis * dot(rest, axis);
  if (fold > 0.01) {
    float often = 95.0 * dense;
    vec4 c = clouds(across * (15.0 * dense) + axis * (vLine.w * 95.0) + broad.xyz * 0.25, pixel * often);
    float off = (c.w - 0.5) / 0.085;
    line = exp(-off * off) * drawn(pixel * often * 0.7) * smoothstep(0.0, 0.5, fold);
    vec3 up = across == vec3(0.0) ? vec3(0.0) : c.xyz - axis * dot(c.xyz, axis);
    vec3 rise = up * (15.0 * dense) + axis * (dot(c.xyz, axis) * often);
    slope += rise * (2.0 * off / 0.085 * line * mix(0.0003, 0.0011, fold) / dense);
  }
  // Veins, and the sinews beside them: the same noise, drawn out along the limb.
  float vein = 0.0;
  if (vDepth.y > 0.01) {
    vec4 c = clouds(across * 34.0 + axis * (vLine.w * 8.0) + 5.3, pixel * 34.0);
    float off = (c.w - 0.52) / 0.06;
    vein = exp(-off * off) * vDepth.y * smoothstep(0.42, 0.6, broad.w + 0.1);
    vec3 rise = (c.xyz - axis * dot(c.xyz, axis)) * 34.0 + axis * (dot(c.xyz, axis) * 8.0);
    slope -= rise * (2.0 * off / 0.06 * vein * 0.0009);
  }

  slope = slope * ASKEW + uOut * (lipLine * 900.0 * 0.00005);

  // Colour: how much blood shines through, how much sun it has seen, and what lies in the furrows.
  float mottled = lumps.w * 0.6 + small.w * 0.4 - 0.5;
  float uneven = 1.0 - 0.55 * face;
  float flush = clamp(0.16 + 0.72 * blood - 0.36 * pale + (1.05 * mottled + 0.6 * (broad.w - 0.5)) * uneven, 0.0, 1.0);
  vec3 hide = mix(uPale, uBlood, flush);
  hide *= mix(vec3(1.0), uSun, clamp(sun * 0.8 + 0.7 * (broad.w - 0.5) * uneven, 0.0, 1.0));
  // The net that shows on cold skin.
  float net = lumps.w - 0.5;
  hide = mix(hide, hide * vec3(0.86, 0.74, 0.82), 0.55 * exp(-net * net * 90.0) * (1.0 - blood) * (1.0 - 0.85 * face));
  hide = mix(hide, hide * vec3(0.8, 0.88, 0.96), vLooks.y);
  // Freckles, where the sun has been.
  shown = drawn(pixel * 210.0);
  if (shown > 0.0) {
    float spot = clouds(rest * 210.0 + 11.0, pixel * 210.0).w;
    hide = mix(hide, hide * vec3(0.7, 0.55, 0.47), shown * (1.0 - 0.7 * face) * smoothstep(0.72, 0.9, spot + 0.16 * (sun - 0.5) + 0.35 * (lumps.w - 0.5)));
  }
  hide *= mix(vec3(0.84, 0.76, 0.73), vec3(1.03), plates) * mix(vec3(0.84, 0.78, 0.76), vec3(1.04), fine);
  hide *= mix(vec3(1.0), vec3(0.52, 0.34, 0.3), line * mix(0.45, 0.85, fold));
  hide = mix(hide, vec3(0.2, 0.17, 0.17), 0.3 * vein);
  hide = mix(hide, vec3(0.275, 0.122, 0.094) * (0.86 + 0.5 * (small.w - 0.5) + 0.05 * lipLine), lip);
  // Brows, the line between the lips, and hair cut down to dots.
  float dots = mix(0.4, smoothstep(0.7, 0.98, cells(rest * 1150.0 + 9.3, pixel * 1150.0).w), drawn(pixel * 1150.0));
  float stubble = vLooks.w * mix(0.72 + 0.7 * dots + 0.5 * (small.w - 0.5) + 0.3 * (lumps.w - 0.5), 1.0, smoothstep(0.0, 0.3, lip));
  hide *= mix(vec3(1.0), vec3(0.42, 0.38, 0.38), clamp(stubble, 0.0, 1.0) * 0.8);
  gloss = 0.66 - 0.16 * vDepth.w + 0.16 * (small.w - 0.5) + 0.2 * (lumps.w - 0.5) + 0.12 * rough + 0.15 * line - 0.05 * vein;
  gloss = mix(gloss - 0.06 * face, 0.42, lip);

  // Nails.
  vec2 on = vec2((vNail.x + 0.4) / 0.86, vNail.y / 0.74);
  vec2 q = on * on;
  float edge = sqrt(sqrt(q.x * q.x + q.y * q.y));
  float soft = clamp(fwidth(vNail.y) + fwidth(vNail.x), 0.02, 1.0);
  float above = smoothstep(0.1, 0.35, vNail.z);
  float nail = (1.0 - smoothstep(1.0 - soft, 1.0 + 0.4 * soft, edge)) * above;
  float cuticle = smoothstep(0.8, 1.0, edge) * (1.0 - smoothstep(1.0, 1.35 + soft, edge)) * above * smoothstep(0.75, 0.2, on.x);
  hide = mix(hide, hide * vec3(0.55, 0.36, 0.32), 0.75 * cuticle * (1.0 - nail));
  if (nail > 0.0) {
    vec3 plate = mix(uPale * vec3(0.78, 0.58, 0.52), uPale * vec3(0.88, 0.75, 0.67), smoothstep(-0.45, -0.75, on.x));
    plate = mix(plate, vec3(0.42, 0.36, 0.28), smoothstep(0.72, 0.84, on.x));
    hide = mix(hide, plate, nail);
    slope *= 1.0 - 0.9 * nail;
    gloss = mix(gloss, 0.3, nail);
  }
`,a2={fours:.9,upright:1.1,heap:.4,side:.9},o2=`
  uniform float uOwnReach;
  vec4 nearerLamp(mat4 lamp, vec4 at) {
    float slope = length(vec3(lamp[0][2], lamp[1][2], lamp[2][2])) / length(vec3(lamp[0][3], lamp[1][3], lamp[2][3]));
    float share = min(0.9, uOwnReach / at.w);
    at.z += share / (1.0 - share) * (at.z - slope * at.w); // in the brackets: the depth of the lamp itself
    return at;
  }
`,s2=`#include <shadowmap_pars_fragment>
  #if defined(USE_SHADOWMAP) && defined(SHADOWMAP_TYPE_PCF)
    float calmShadow(sampler2DShadow map, vec2 size, float intensity, float bias, float radius, vec4 at) {
      at.xyz /= at.w;
      #ifdef USE_REVERSED_DEPTH_BUFFER
        at.z -= bias;
      #else
        at.z += bias;
      #endif
      if (at.x < 0.0 || at.x > 1.0 || at.y < 0.0 || at.y > 1.0 || at.z > 1.0) return 1.0;
      vec2 texel = radius * 0.2 / size;
      float lit = 0.0;
      for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) {
        lit += texture(map, vec3(at.xy + vec2(float(3 * i - j), float(i + 3 * j)) * texel, at.z));
      }
      return mix(1.0, lit / 9.0, intensity);
    }
    #define getShadow calmShadow
  #endif
`,c2=4803149,l2={color:0xe9e2d2,light:.12},u2={color:0xff6a00,light:1.1};function d2(e,t,{color:n,light:r}){return e.onBeforeCompile=e=>{Object.assign(e.uniforms,{uXray:t,uXrayColor:{value:new _e(n)},uXrayLight:{value:r}}),e.fragmentShader=`uniform float uXray;
uniform vec3 uXrayColor;
uniform float uXrayLight;
${e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        if (uXray > 0.0) {
          // Keep a little of the shading, so that the rim of a pointer still sets off its face.
          vec3 xrayed = uXrayColor * clamp(dot(diffuseColor.rgb, vec3(0.33)) * 7.0, 0.35, 1.0);
          diffuseColor.rgb = mix(diffuseColor.rgb, xrayed, uXray);
          totalEmissiveRadiance = mix(totalEmissiveRadiance, xrayed * uXrayLight, uXray);
        }`)}`},e}function f2(){let e=new he(tm.radius/1e3,40,56),{position:t}=e.attributes,n=new H,r=Math.asin((tm.iris+.5)/tm.radius);for(let e=0;e<t.count;e++){n.fromBufferAttribute(t,e);let i=Math.acos(Sg(n.y/n.length(),-1,1))/r;i<1&&n.setLength((tm.radius+tm.cornea*(1-i*i)**1.6)/1e3),t.setXYZ(e,n.x,n.y,n.z)}return e.computeVertexNormals(),e}function p2(e,t,n,r,i){e.onBeforeCompile=e=>{Object.assign(e.uniforms,{uXray:t,uTurn:n,uLids:r,uSide:{value:i}}),e.vertexShader=`varying vec3 vBall;
varying vec3 vFrom;
${e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
      vBall = position * 1000.0;
      vFrom = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz * 1000.0;`)}`,e.fragmentShader=`uniform float uXray;
uniform mat3 uTurn;
uniform vec2 uLids;
uniform float uSide;
varying vec3 vBall;
varying vec3 vFrom;
${e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
      const float RADIUS = ${t2(tm.radius)};
      const float IRIS = ${t2(tm.iris)};
      // The iris lies behind clear water: what is seen of it is bent and deeper than the surface.
      vec3 sight = refract(normalize(vBall - vFrom), normalize(vec3(vBall.x, vBall.y - 4.9, vBall.z)), 0.75);
      float depth = RADIUS * 0.845;
      vec2 seat = vBall.xz + sight.xz * max(0.0, (vBall.y - depth) / max(0.2, -sight.y));
      float off = length(seat) / IRIS;
      float turn = atan(seat.x, seat.y);
      float fibre = 0.5 + 0.22 * sin(turn * 31.0 + 3.0 * sin(turn * 5.0)) + 0.2 * sin(turn * 53.0 + 2.0 * sin(turn * 7.0 + off * 4.0)) + 0.12 * sin(turn * 89.0 + off * 9.0);
      float white = length(vBall.xz) / RADIUS;
      vec3 sclera = mix(vec3(0.56, 0.52, 0.47), vec3(0.45, 0.26, 0.2), smoothstep(0.62, 1.0, white));
      float vessel = 0.5 + 0.5 * sin(vBall.x * 2.1 + 2.4 * sin(vBall.z * 0.9 + vBall.x * 0.7) + 1.3 * sin(vBall.z * 2.3));
      sclera *= mix(vec3(1.0), vec3(0.92, 0.6, 0.52), 0.55 * smoothstep(0.93, 1.0, vessel) * smoothstep(0.55, 0.95, white));
      vec3 iris = mix(vec3(0.042, 0.026, 0.016), vec3(0.105, 0.063, 0.034), (0.35 + 0.65 * fibre) * smoothstep(1.02, 0.6, off));
      iris = mix(iris, vec3(0.135, 0.075, 0.033), 0.6 * smoothstep(0.66, 0.46, off + 0.04 * sin(turn * 17.0)) * (0.6 + 0.4 * fibre));
      iris *= mix(1.0, 0.32, smoothstep(0.82, 1.0, off)); // the dark ring at its edge
      vec3 seen = mix(iris, sclera, smoothstep(0.95, 1.1, max(off, length(vBall.xz) / IRIS)));
      seen *= smoothstep(0.35, 0.42, off );
      // Shade of the lids: they lie on the eye, and the lashes hang over it.
      vec3 fixed3 = uTurn * vBall;
      float rise = degrees(atan(-fixed3.x, fixed3.y));
      float along = fixed3.z * uSide;
      float open = (1.0 - along * along / 230.0);
      float under = (23.0 * open - uLids.x) - rise;
      float over = rise + 21.0 * open + uLids.y;
      float lit = mix(0.24, 1.0, smoothstep(-1.0, 15.0, under)) * mix(0.55, 1.0, smoothstep(-1.0, 7.0, over)) * mix(0.55, 1.0, smoothstep(0.02, 0.45, open));
      diffuseColor.rgb = mix(seen * lit, vec3(0.0036, 0.0018, 0.0015), uXray);`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = mix(roughness, 0.24, smoothstep(0.98, 1.2, length(vBall.xz) / IRIS));`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
        reflectedLight.indirectSpecular *= mix(lit * lit, 1.0, uXray);
        reflectedLight.directSpecular *= mix(smoothstep(0.3, 0.75, lit), 1.0, uXray);`)}`}}function m2({clouds:e,cells:t}=hv()){return Object.fromEntries(Object.entries({clouds:e,cells:t}).map(([e,t])=>{let n=new oe(t,fv.size,fv.size,fv.size);return n.wrapS=n.wrapT=n.wrapR=h,n.magFilter=B,n.minFilter=wt,n.generateMipmaps=!0,n.needsUpdate=!0,[e,n]}))}var h2=`#include <lights_physical_pars_fragment>
  float thinHere = 0.0;
  float skinHere = 1.0;
  float faceHere = 0.0;
  vec3 headHere = vec3(0.0);
  uniform mat3 uSkull;
  // What an egg in the way takes of the light. Whoever is on the egg itself is not in its shade.
  float eggShade(vec3 from, vec3 to, vec3 middle, vec3 radii, float soft) {
    vec3 o = (from - middle) / radii;
    vec3 way = to / radii;
    float l = length(way);
    way /= l;
    float b = dot(o, way);
    float c = dot(o, o) - 1.0;
    float near = length(o + way * max(0.0, -b)); // how close the light passes to its middle
    return b < 0.0 ? (1.0 - smoothstep(1.0 - soft, 1.0 + soft, near)) * smoothstep(0.15, 0.9, c) : 0.0;
  }
  /** The map of the shadow is too coarse for a face, so its nose and brows throw theirs like this. */
  float faceShade(vec3 light) {
    vec3 to = inverseTransformDirection(light, viewMatrix) * uSkull;
    to = vec3(to.y, -to.x, to.z);
    float dark = eggShade(headHere, to, vec3(0.1905, -0.0165, 0.0), vec3(0.0085, 0.0075, 0.0115), 0.35);
    dark = max(dark, eggShade(headHere, to, vec3(0.1795, 0.0, 0.0), vec3(0.0095, 0.021, 0.0065), 0.4));
    vec3 brow = vec3(0.1665, 0.031, 0.026 * sign(headHere.z));
    dark = max(dark, 0.8 * eggShade(headHere, to, brow, vec3(0.0085, 0.0055, 0.019), 0.6));
    return (1.0 - 0.85 * dark * faceHere) * mix(1.0, smoothstep(0.06, 0.42, vOpen), faceHere);
  }
  void lightSkin(const in IncidentLight fullLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
    IncidentLight directLight = fullLight;
    if (faceHere > 0.01) directLight.color *= faceShade(fullLight.direction);
    RE_Direct_Physical(directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
    float facing = dot(geometryNormal, directLight.direction);
    vec3 reach = vec3(0.26, 0.12, 0.08);
    vec3 lit = clamp((facing + reach) / (1.0 + reach), 0.0, 1.0);
    vec3 inside = lit * lit - max(facing, 0.0) * max(facing, 0.0);
    vec3 through = vec3(1.0, 0.2, 0.08) * thinHere * (0.25 + pow(max(0.0, dot(geometryViewDir, -directLight.direction)), 3.0)) * max(0.0, 0.35 - facing);
    reflectedLight.directDiffuse += directLight.color * (max(vec3(0.0), inside) * material.diffuseColor * 0.6 + through * 0.5) * (RECIPROCAL_PI * skinHere);
  }
  #undef RE_Direct
  #define RE_Direct lightSkin
`;function g2(e,t,n,r,i,a){let o={value:new be().set(0,1,0,0,-1,0,0,0,0,0,1,0,0,0,0,1).multiply(i.clone().invert())},c={value:new H().setFromMatrixColumn(i,2)},l=t=>{t.uniforms.uGrow=e,t.uniforms.uOwnReach={value:n},t.vertexShader=`attribute vec3 aCore;
attribute float aDelay;
uniform float uGrow;
varying float vFront;
${o2}${t.vertexShader.replace(`#include <begin_vertex>`,e2).replace(`#include <project_vertex>`,`#include <project_vertex>
 if (uGrow == 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);`).replace(`#include <shadowmap_vertex>`,`#include <shadowmap_vertex>
          #if defined(USE_SHADOWMAP) && NUM_SPOT_LIGHT_COORDS > 0
            #pragma unroll_loop_start
            for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
              vSpotLightCoord[ i ] = nearerLamp(spotLightMatrix[ i ], vSpotLightCoord[ i ]);
            }
            #pragma unroll_loop_end
          #endif`)}`},d={uPale:{value:new _e(0xad957e)},uBlood:{value:new _e(9198153)},uSun:{value:new _e(0xd9bea6)}},f=(e,t)=>{l(e),Object.assign(e.uniforms,d,{uClouds:{value:r.clouds},uCells:{value:r.cells},uToHead:o,uOut:c,uSkull:a}),e.vertexShader=`uniform mat4 uToHead;
attribute vec4 aLooks;
attribute float aOpen;
attribute vec4 aMarks;
attribute vec4 aDepth;
attribute vec4 aLine;
attribute vec3 aNail;
${r2}${e.vertexShader.replace(e2,`${e2}
 vRest = position;
 vOpen = aOpen;
 vMarks = aMarks;
 vDepth = aDepth;
 vLine = aLine;
 vNail = aNail;
 vLooks = aLooks;
 vHead = (uToHead * vec4(position, 1.0)).xyz;`)}`,e.fragmentShader=`varying float vFront;
uniform vec3 uPale;
uniform vec3 uBlood;
uniform vec3 uSun;
uniform vec3 uOut;
${r2}${n2}${e.fragmentShader.replace(`#include <shadowmap_pars_fragment>`,s2).replace(`#include <lights_physical_pars_fragment>`,h2).replace(`#include <color_fragment>`,`#include <color_fragment>
        vec3 slope = vec3(0.0);
        float gloss = 0.82;
        // Where it has not begun to grow there is none yet. It lay between the bones from the start, and all of it came at once.
        if (vFront < ${t2(Ty[1])} && vFront < mix(${t2(Ty[0])}, ${t2(Ty[1])}, smoothstep(0.3, 0.7, 0.6 * clouds(ASKEW * vRest * 45.0, 0.05).w + 0.4 * clouds(ASKEW * vRest * 9.0, 0.05).w))) discard;
        ${t?`if (uXray == 0.0) discard;
 if (uXray < 1.0)`:``} {
          ${i2}
          diffuseColor.rgb = hide;
        }`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = ${t?`mix(gloss, roughness, uXray)`:`gloss`};`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
 thinHere = vMarks.w;
 faceHere = smoothstep(0.75, 1.0, vLooks.x);
 headHere = vHead;
 ${t?`skinHere = 1.0 - uXray;`:``}`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
        float open = ${t?`uXray + (1.0 - uXray) * `:``}smoothstep(0.1, 0.95, vOpen);
        // Light that finds its way into a fold has been through skin before.
        vec3 warm = pow(vec3(open), vec3(0.8, 1.12, 1.25));
        reflectedLight.directDiffuse *= mix(vec3(0.12), vec3(1.0), warm);
        reflectedLight.directSpecular *= open;
        reflectedLight.indirectDiffuse *= mix(vec3(0.45), vec3(1.0), warm);
        reflectedLight.indirectSpecular *= mix(0.3, 1.0, open);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        vec3 px = dFdx(vViewPosition);
        vec3 py = dFdy(vViewPosition);
        vec3 r1 = cross(py, normal);
        vec3 r2 = cross(normal, px);
        float det = dot(px, r1);
        ${t?`slope *= 1.0 - uXray;`:``}
        vec2 rise = vec2(dot(slope, dFdx(vRest)), dot(slope, dFdy(vRest)));
        normal = normalize(abs(det) * normal + sign(det) * (rise.x * r1 + rise.y * r2));`)}`},p=new u({color:0xffffff,roughness:.82});p.onBeforeCompile=e=>f(e,!1);let m=new s({depthPacking:pe});m.onBeforeCompile=l;let h=new u({color:p.color,roughness:.82,side:2,shadowSide:1,transparent:!0,depthWrite:!1,forceSinglePass:!0});h.onBeforeCompile=e=>{f(e,!0),Object.assign(e.uniforms,{uXray:t,uGlass:{value:new _e(c2)}}),e.fragmentShader=`uniform float uXray;
uniform vec3 uGlass;
${e.fragmentShader.replace(`#include <normal_fragment_maps>`,`diffuseColor.rgb = mix(diffuseColor.rgb, uGlass, uXray) * (gl_FrontFacing ? 1.0 : 0.45);
 #include <normal_fragment_maps>`).replace(`#include <opaque_fragment>`,`
        float rim = 1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition)));
        diffuseColor.a *= mix(1.0, (gl_FrontFacing ? 0.12 : 0.04) + 0.62 * rim * rim, uXray);
        outgoingLight = mix(outgoingLight, outgoingLight * 0.5 + vec3(0.2, 0.21, 0.225), uXray);
        #include <opaque_fragment>`)}`};let g=new s({depthPacking:pe});return g.onBeforeCompile=e=>{l(e),e.uniforms.uXray=t,e.fragmentShader=`uniform float uXray;
${e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
      if (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) < uXray) discard;`)}`},{skin:p,shadow:m,veil:h,veilShadow:g,nearMaterial:np(t,l)}}function _2(e,t,n,r){let i=e.value-t,a=(e.speed+n*i)*r,o=Math.exp(-n*r);e.speed=(e.speed-n*a)*o,e.value=t+(i+a)*o}var v2={fours:`Four-footed.`,upright:`Two-footed. We guessed.`,heap:`Found lying down. Assumed natural.`},y2={swapped:`Two-handed. We guessed.`,other:`One foot, one hand. We guessed.`},b2={swapped:`Legs in front, probably to arrive first.`,legsLeft:`Both legs on the left. Probably walked in circles.`,legsRight:`Both legs on the right. Probably walked in circles.`,crosswise:`A leg and an arm at each end, for balance.`},x2={nose:`horn`,brow:`brow horn`,back:`back plate`,tailTip:`tail spike`,thumb:`thumb spike`,heel:`heel spur`};function S2(e){if(e.length===2&&e.includes(`nose`)&&e.includes(`brow`))return`Two horns, purpose uncertain.`;let t=[...new Set(e.map(e=>e.startsWith(`thumb`)?`thumb`:e))],n=Object.keys(x2).filter(e=>t.includes(e)).map(t=>t===`thumb`&&e.includes(`thumbL`)&&e.includes(`thumbR`)?`thumb spikes`:x2[t]),r=`${n.slice(0,-1).join(`, `)} and ${n.at(-1)}, purpose uncertain.`;return r[0].toUpperCase()+r.slice(1)}var C2=({hipL:e,hipR:t,shoulderL:n})=>e===t?`swapped`:e===n?e===`leg`?`legsLeft`:`legsRight`:`crosswise`,w2={nose:`Horn, purpose uncertain.`,brow:`Horn on the brow, purpose uncertain.`,back:`Single plate on the back, probably for display.`,tailTip:`Tail ends in a weapon.`,thumb:`One thumb spike. The other is missing.`,thumbs:`A spike on each thumb, as expected.`,heel:`Spur on the heel, use unknown.`,none:`One loose part, not placed.`};function T2({build:e}={}){let t=gy(e),n=t.filter(e=>e.startsWith(`thumb`)).length,r=t.length===0?`none`:n===2&&t.length===2?`thumbs`:t.length>1?`several`:n?`thumb`:t[0],i=t_(e),a=l_(e),o=u_(a)?C2(a):null;return{name:`HUMAN`,lines:[o&&i===`upright`?y2[o]??y2.other:v2[i],...o?[b2[o]]:[],...Eg(e).tailBroken?[`Tail broken to fit.`]:[],w2[r]??S2(t),`Known from one specimen.`]}}var E2=2.1,e4=2.6,t4=95,n4=[-35,40],r4=30,i4=30*rg,a4=1.3,o4=55*rg;function s4({build:e,meshes:t=yv({build:e}),horns:n=[],touch:r=!1,rehearsal:i=a4}={}){let a=i1(e),o=new ce;o.name=`human`;let s={value:0},c={bone:new u({color:0xcbb693,roughness:.78}),plaster:new u({color:0xe8e6e0,roughness:.95}),rim:new u({color:1971986,roughness:.6}),face:new u({color:0xf4ecda,roughness:.6,emissive:0xf4ecda,emissiveIntensity:.55}),eyeL:new u({roughness:.06}),eyeR:new u({roughness:.06}),hair:new u({color:2891542,roughness:.9,envMapIntensity:.5,side:2,transparent:!0,depthWrite:!1}),tear:new u({color:9067084,roughness:.05,transparent:!0,opacity:.4,depthWrite:!1})};d2(c.bone,s,l2);for(let e of[c.plaster,c.rim,c.face])d2(e,s,u2);for(let e of n)e.traverse(e=>{e.isMesh&&d2(e.material,s,u2)});let l=(e,t,n)=>{let r=new an(e,t);return r.castShadow=!0,r.receiveShadow=!0,n.add(r),r},d=a1({..._0,build:e,plan:a}),f=d.segments.map(e=>{let n=new ce;n.name=e.id,n.matrixAutoUpdate=!1;let r=t.ready?.[e.id];return l(r?Sv(r):oy(e,t,d.segments),e.bone.startsWith(`tail`)?c.plaster:c.bone,n),o.add(n),n}),p=f.map(e=>e.children[0]),m=f[d.segments.findIndex(e=>e.id===`skull`)],h=r?wy():Sy(),g=({at:e,axis:t},n,r,i)=>{let a=new ce;a.name=`cursor`,i?a.add(i):(l(h.rim,c.rim,a),l(h.face,c.face,a));let s=new H(...t),u=n.clone().addScaledVector(s,-n.dot(s)).normalize();return a.matrix.makeBasis(new H().crossVectors(s,u),s,u).setPosition(...e),r!==o&&a.matrix.premultiply(sy(d.segments[f.indexOf(r)]).invert()),a.matrix.decompose(a.position,a.quaternion,a.scale),r.add(a),a},_=new H(...ly).normalize(),v=gy(e).map((e,t)=>{let r=f[d.segments.findIndex(t=>t.id===_y(e,a))],i=r===m,o=g(vy(e,d.segments,a,n.length>0),i?new H(1,0,0):_,r,n[t]);return{cursor:o,onHead:i,rest:o.quaternion.clone()}});if(!v.length){let[e,t]=yy[a.stance],r=new H(_.x,0,_.z).normalize(),i=r.clone().multiplyScalar(Math.cos(by)).addScaledVector(Tv,Math.sin(by)),s=new H().crossVectors(Tv,i).normalize(),u=new H().crossVectors(i,s),d=Math.atan2(8.05,18.6)+Math.atan2(2.6,6.7),f=u.clone().multiplyScalar(Math.cos(d)).addScaledVector(s,-Math.sin(d)),p=g({at:[e,0,t],axis:f.toArray()},i,o,n[0]);p.updateMatrixWorld(!0),p.position.y=.0015-new bt().setFromObject(p,!0).min.y,p.updateMatrixWorld(!0);let m=new bt().setFromObject(p,!0).getCenter(new H),h=l(new xe(.05,.05,.03),c.plaster,o);h.name=`block`,h.position.copy(m).addScaledVector(r,-.043).setY(.0255),h.rotation.y=Math.atan2(r.x,r.z),v.push({cursor:p,onHead:!1})}let y=[0,1].map(()=>({value:new Et})),b=[-1,1].map((e,t)=>{let n=t?c.eyeR:c.eyeL,r={value:new U};p2(n,s,r,y[t],e);let i=l(f2(),n,m);return i.name=`eye`,i.position.set(-tm.at[1],tm.at[0],e*tm.at[2]).divideScalar(1e3),i.castShadow=!1,i.onBeforeRender=()=>r.value.setFromMatrix4(i.matrix),i}),x=Th.map(e=>{let t=new ce;return t.name=e,t.matrixAutoUpdate=!1,m.add(t),t}),C=[];for(let[e,n]of Object.entries(t.hair??wh())){let t=new an(Sv(n),c.hair);(x[Th.indexOf(e)]??m).add(t),C.push(t)}for(let[e,t]of[-1,1].entries()){let n=new an(Sv(eg(t)),c.tear);x[e*2+1].add(n),C.push(n)}for(let e of C)e.name=`fine`,e.receiveShadow=!0;let w=t.stance===iv(e)?t.flesh:vv(e,.0075),T=new St;T.setAttribute(`position`,new dt(w.position,3)),T.setAttribute(`normal`,new dt(w.normal,3)),T.setAttribute(`aOpen`,new dt(w.open,1)),T.setAttribute(`aCore`,new dt(w.core,3)),T.setAttribute(`aMarks`,new dt(w.marks,4,!0)),T.setAttribute(`aDepth`,new dt(w.depth,4,!0)),T.setAttribute(`aLooks`,new dt(w.looks,4,!0)),T.setAttribute(`aLine`,new dt(w.line,4)),T.setAttribute(`aNail`,new dt(w.nail,3)),T.setAttribute(`skinIndex`,new dt(w.skinIndex,4)),T.setAttribute(`skinWeight`,new dt(w.skinWeight,4)),T.setIndex(new dt(w.index,1));let E=new Float32Array(w.position.length/3).map((e,t)=>Math.hypot(w.position[t*3],w.position[t*3+1]-a.height,w.position[t*3+2])),D=E.reduce((e,t)=>Math.max(e,t),0);T.setAttribute(`aDelay`,new dt(E.map(e=>e/D),1));let O=p.flatMap((e,t)=>{if(/^(tail|fingers|toes|hand|foot)/.test(d.segments[t].bone))return[];e.geometry.computeBoundingBox();let n=e.geometry.boundingBox.getCenter(new H),r=n.clone().applyMatrix4(sy(d.segments[t]));return{bone:e,middle:n,late:Math.hypot(r.x,r.y-a.height,r.z)/D}});function k(){for(let{bone:e,middle:t,late:n}of O){let r=s.value>0?1:1-Ey*Cg(.25,.8,A.value*1.6-n*.6);e.scale.setScalar(r),e.position.copy(t).multiplyScalar(1-r)}}let A={value:0},j={value:new U},M=m2(t.pores),{skin:N,shadow:P,veil:ee,veilShadow:te,nearMaterial:F}=g2(A,s,a2[a.rolls?`side`:a.stance],M,sy(d.segments[f.indexOf(m)]),j),I=new me(T,N);I.name=`flesh`,I.onBeforeRender=()=>j.value.setFromMatrix4(new be().extractRotation(m.matrixWorld)),I.customDepthMaterial=P,I.frustumCulled=!1,I.castShadow=!0,I.receiveShadow=!0;let L=[...d.segments,...Th].map(()=>Object.assign(new gt,{matrixAutoUpdate:!1}));o.add(I,...L);let R=new be,ne=d.segments.findIndex(e=>e.id===`spineB`);function re(e,t=0){e.segments.forEach((e,n)=>{f[n].matrix.copy(sy(e)),L[n].matrix.copy(f[n].matrix),n===ne&&L[n].matrix.multiply(R.makeScale(a.stance===`heap`?1:1+t,1,1+t)),f[n].matrixWorldNeedsUpdate=L[n].matrixWorldNeedsUpdate=!0})}let[z,ie]=[1,-1].map(e=>[-1,1].map(t=>new be().makeTranslation(-tm.at[1]/1e3*e,tm.at[0]/1e3*e,t*tm.at[2]/1e3*e)));function ae(e,t){x.forEach((n,r)=>{let[i,a]=[r>>1,r%2];n.matrix.makeRotationZ(-(a?t:e)*rg).premultiply(z[i]).multiply(ie[i]),y[i].value.set(e,t);let o=L[f.length+r];o.matrix.multiplyMatrices(m.matrix,n.matrix),n.matrixWorldNeedsUpdate=o.matrixWorldNeedsUpdate=!0})}re(d),ae(0,0),o.updateMatrixWorld(!0),I.bind(new S(L));let oe=new me(T,ee);oe.name=`glass`,oe.onBeforeRender=I.onBeforeRender,oe.customDepthMaterial=te,oe.frustumCulled=!1,oe.receiveShadow=!0,oe.renderOrder=1,oe.bind(I.skeleton,I.bindMatrix),o.add(oe);let se=new me(T,F);se.name=`near`,se.frustumCulled=!1,se.renderOrder=.5,se.bind(I.skeleton,I.bindMatrix),o.add(se);let le=!1;oe.castShadow=!0,oe.onAfterRender=()=>{le=!0,ve()};let de=Object.fromEntries([`lift`,`yaw`,`pitch`,`tilt`,`swivel`].map(e=>[e,{value:0,speed:0}])),fe=null,pe=0,he=new H,ge=new H(-tm.at[1],tm.at[0],0).divideScalar(1e3),_e=new H(...d.segments.find(e=>e.id===`skull`).start);function ve(){let e=!le&&pe>i;I.visible=e||A.value>0&&s.value===0,oe.visible=e||A.value>0&&s.value>0;for(let e of p)e.castShadow=A.value<1||s.value>0;k();let t=Cg(.85,1,A.value)*(1-s.value);for(let e of C)e.visible=t>0;c.hair.opacity=t,c.tear.opacity=.4*t,se.visible=e||A.value>0&&s.value>0&&tp(s.value)>0}function ye(e){A.value=Sg(e,0,1),ve();let t=Cg(.5,.74,A.value);for(let e of b)e.visible=t>0,e.scale.setScalar(Math.max(.01,t))}function Se(e){fe=e?(fe??new H).copy(e):null}function Ce({cursor:e,rest:t},n){let r=[0,1,2].map(n=>new H().setComponent(n,1).applyQuaternion(t).transformDirection(e.parent.matrix));return Sg(Math.atan2(n.dot(r[0]),n.dot(r[2])),-o4,o4)}let we=2;function Te(e){(e>.5||A.value<1)&&(we=pe+1.6);let t=pe-we,n=t<0?0:t<.08?Cg(0,.08,t):1-Cg(.11,.32,t);t>.4&&(we=pe+2.2+3.4*(.5+.5*Math.sin(pe*12.9898)));let r=Sg(Math.asin(Sg(Ee.x,-1,1))/rg*.7,-10,16);if(ae(xg(r,43,n),xg(r*.35,-4,n)),A.value===1)for(let e of b)e.scale.setScalar(1-.08*n)}let Ee=new H(0,1,0),et=new H,tt=new H,nt=0;function rt(e){et.set(0,1,0);let t=0;fe&&(et.copy(fe),m.worldToLocal(et).sub(ge),t=1/Math.max(.2,et.length()),et.normalize(),Math.acos(Sg(et.y,-1,1))>i4&&et.set(et.x,0,et.z).setLength(Math.sin(i4)).setY(Math.cos(i4))),Ee.lerp(et,1-Math.exp(-9*e)).normalize(),nt+=(t-nt)*(1-Math.exp(-9*e));for(let e of b)tt.copy(Ee),tt.z-=e.position.z*nt,e.quaternion.setFromUnitVectors(Tv,tt.normalize());Te(e)}let it=new H,at=new H,ot=new ue;function st(t){pe+=t,!le&&pe>i&&ve();let[n,r]=[0,0];if(it.copy(_),fe){o.updateWorldMatrix(!0,!1),o.worldToLocal(he.copy(fe)).sub(_e),it.copy(he).normalize(),o.worldToLocal(at.copy(ge).applyMatrix4(m.matrixWorld)).sub(_e);let e=Math.atan2(he.z-at.z,he.x-at.x)/rg;n=Math.sign(e)*Sg(Math.abs(e)-r4,0,t4),r=Sg(Math.atan2(he.y,Math.hypot(he.x,he.z))/rg,...n4)}_2(de.lift,+!!fe,E2,t);let s=fe?Cg(.25,.75,de.lift.value):0;_2(de.yaw,n*s,e4,t),_2(de.pitch,r,e4,t),_2(de.tilt,Math.sign(n)*gg*s,e4*.6,t);let c=Cg(.9,1,A.value);re(a1({build:e,plan:a,lift:de.lift.value,yaw:de.yaw.value,pitch:de.pitch.value,tilt:de.tilt.value,sway:c*a.sway*Math.sin(pe*.7)}),c*.014*Math.sin(pe*1.5)),m.updateWorldMatrix(!0,!1),rt(t);let l=v.find(e=>e.onHead);if(l){_2(de.swivel,Ce(l,it),e4*2,t),ot.setFromAxisAngle(Tv,de.swivel.value);for(let{cursor:e,onHead:t,rest:n}of v)t&&e.quaternion.copy(n).multiply(ot)}}ye(0);let ct=function(){let e=[];for(let t=0;t<w.position.length;t+=75)e.push(new H().fromArray(w.position,t));for(let t of[null,_.clone().multiplyScalar(5)]){Se(t),st(100),o.updateMatrixWorld(!0);for(let t of[m,...v.map(e=>e.cursor)])t.traverse(({geometry:t,matrixWorld:n})=>{for(let r=0;r<(t?.attributes.position.count??0);r+=9)e.push(new H().fromBufferAttribute(t.attributes.position,r).applyMatrix4(n))})}return Se(null),st(100),pe=0,e}(),lt=new bt().setFromPoints(ct);lt.min.y=0;let ut=v.map(({cursor:e})=>{let t=new be().copy(e.matrixWorld).invert(),n=new bt;return e.traverse(e=>{e.isMesh&&(e.geometry.computeBoundingBox(),n.union(e.geometry.boundingBox.clone().applyMatrix4(t.clone().multiply(e.matrixWorld))))}),n.getCenter(new H)});return{group:o,outline:ct,box:lt,viewFrom:new H(...ly),setGrow:ye,lookAt:Se,pointers:function(){return v.map(({cursor:e},t)=>(e.updateWorldMatrix(!0,!1),e.localToWorld(ut[t].clone())))},update:st,dispose:function(){o.removeFromParent();for(let e of n)e.removeFromParent();o.traverse(e=>e.geometry?.dispose()),I.skeleton.dispose();for(let e of[N,P,ee,te,F,...Object.values(c),...Object.values(M)])e.dispose()},get xray(){return s.value},set xray(e){s.value=Sg(Number(e),0,1),ve()}}}typeof document>`u`&&globalThis.name===bv&&(onmessage=({data:e})=>{let t=yv(e),n=e=>Object.values(e).flatMap(e=>ArrayBuffer.isView(e)?e.buffer:typeof e==`object`?n(e):[]);postMessage(t,n(t))});var c4=[-10,75],l4=[0,60],u4=Math.PI/180,d4=Object.fromEntries(_c.map(e=>[e.id,e])),f4={femur:296,tibia:250,foot:298,toes:0},p4={humerus:262,forearm:276,hand:275,fingers:0},m4={humerus:200,forearm:320,hand:275,fingers:0},h4=35,g4=45,_4=15,v4=(e,t)=>d4[e].length*Math.sin(t*u4),y4=e=>-Object.entries(e).reduce((e,[t,n])=>e+v4(t,n),0),b4=(e,t,n)=>Object.fromEntries(Object.keys(e).map(r=>[r,e[r]+(t[r]-e[r])*n])),x4=(e,[t,n])=>Math.min(n,Math.max(t,e));function S4(e,t,n){let r=Math.sign(e(t));if(r===Math.sign(e(n)))return Math.abs(e(t))<Math.abs(e(n))?t:n;for(let i=0;i<40;i++){let i=(t+n)/2;Math.sign(e(i))===r?t=i:n=i}return(t+n)/2}function C4(e,t,n){let r={},i=n;for(let[n,a]of[[`tailA`,.3],[`tailB`,.7],[`tailC`,1]]){let o=180+e+t*a;i+v4(n,o)<0&&(o=180+Math.asin(Math.min(1,i/d4[n].length))/u4),r[n]=o,i=Math.max(0,i+v4(n,o))}return r}function w4(e,t,n){let r={...f4,femur:f4.femur+n},i={spineA:e,spineB:e-4},[,a]=d4.femur.attach,[o,s]=d4.humerus.attach,c=y4(r)+a*Math.cos(e*u4),l=c+v4(`spineA`,i.spineA)+v4(`spineB`,i.spineB)+o*Math.sin(i.spineB*u4)-s*Math.cos(i.spineB*u4),u=l<=y4(p4),d=u?b4(p4,m4,S4(e=>y4(b4(p4,m4,e))-l,0,1)):{humerus:250+e*.4,forearm:310+e*.4,hand:305,fingers:290};return{handsDown:u,pitch:{...i,...r,...d,...C4(e,t,c),neck:24+e*.7,skull:-14}}}function T4({tilt:e,droop:t,spikeSockets:n=[],limbs:r=null,held:i=0}){let a=x4(e,c4),o=x4(t,l4);if(!pl(r))return uu(r,{tilt:a,droop:o,spikeSockets:n,held:i});let s=e=>Sc(w4(a,o,e).pitch,n),c=s(0);return w4(a,o,0).handsDown||sl(c).contacts.some(e=>e.startsWith(`tail`))?c:s(S4(e=>{let t=s(e),n=t.segments.find(e=>e.bone===`toes`);return(n.start[0]+n.end[0])/2-sl(t).comX},-35,h4))}var E4=[`shoulderL`,`shoulderR`],e3=30;function t3(e){let{stable:t,contacts:n}=sl(e),r=cl(e),i=e.spikes.map(e=>e.id),a=i.includes(`spikeNose`),o=i.every(e=>e===`spikeL`||e===`spikeR`),s=e.stance?mu(e):null,c=s?E4.every(t=>e.stance.down.has(t)):n.includes(`fingers`),l=`walks`;r.broken?l=`tailBreaks`:(s??{stable:t}).stable||(l=`topples`);let u=null,d=al(e).spineA;return r.broken&&(r.hung=d<e3),s?{outcome:l,bend:r,onFours:c,spikes:i,spikeOnNose:a,resembles:u,limbs:e.limbs,down:[...e.stance.down],falls:s.falls}:(i.length===1&&a?c&&d<g4&&(u=`crystalPalace`):o?d>=g4&&r.broken?u=`dollo`:d<=_4&&l===`walks`&&(u=`modern`):u=null,{outcome:l,bend:r,onFours:c,spikes:i,spikeOnNose:a,resembles:u})}var n3=Math.PI/180,r3=Object.fromEntries(_c.map(e=>[e.id,e.length])),i3=2.6,a3=.66,o3=1.1,s3=.99,c3=.9995,l3=240,u3={hindL:0,frontL:.25,hindR:.5,frontR:.75},d3={hind:{upper:`femur`,lower:`tibia`,end:`foot`,bend:1,lift:.22},front:{upper:`humerus`,lower:`forearm`,end:`hand`,bend:-1,lift:.18}},f3=.022,p3={hind:0,front:.25},m3=e=>e*e*(3-2*e),h3=(e,t)=>Math.atan2(t[1]-e[1],t[0]-e[0]);function g3(e,t,n){if(e<a3)return[t*(.5-e/a3),0];let r=(e-a3)/.33999999999999997;return[t*(m3(r)-.5),n*Math.sin(Math.PI*r)]}function _3(e,t,n,r,i,a){let o=Math.hypot(t[0]-e[0],t[1]-e[1]);if(o>(n+r)*a||o<Math.abs(n-r)*1.02)return null;let s=(n*n+o*o-r*r)/(2*n*o),c=h3(e,t)+i*Math.acos(Math.min(1,Math.max(-1,s))),l=[e[0]+n*Math.cos(c),e[1]+n*Math.sin(c)];return[c/n3,h3(l,t)/n3]}function v3({tilt:e,droop:t,spikeSockets:n=[],limbs:r=null}){if(!pl(r))return S3(r,{tilt:e,droop:t,spikeSockets:n});let i=T4({tilt:e,droop:t,spikeSockets:n}),a=al(i),o=(e,t)=>i.segments.find(t=>t.bone===e)[t],s=o(`fingers`,`start`)[1]<.08,c=s?[`hind`,`front`]:[`hind`],l=(e,t,n,r=c3,i=1)=>{let{upper:a,lower:s,end:c,bend:l,lift:u}=d3[e],[d,f]=g3((t%1+1)%1,n,u).map(e=>e*i),p=o(c,`start`),m=f3*Math.cos((t-p3[e])*4*Math.PI)*i;return _3(o(a,`start`),[p[0]+d,p[1]+f-m],r3[a],r3[s],l,r)},u=o3,d=e=>c.every(t=>{for(let n=0;n<l3;n++)if(!l(t,n/l3,e,s3))return!1;return!0});for(;u>.1&&!d(u);)u-=.05;return u<=.1?null:{poseAt:function(e,t=1){let r=e/i3,i=Math.sin(r*4*Math.PI)*t,o=[`L`,`R`].map(e=>{let n={...a};n.neck+=i*1.6,n.skull-=i*1.2,n.tailB-=(t+i)*.6,n.tailC-=(t+i)*1.2;for(let i of c){let[a,o]=l(i,r+u3[i+e],u,c3,t);n[d3[i].upper]=a,n[d3[i].lower]=o}if(!s){let i=Math.sin((r+u3[`hind${e}`])*2*Math.PI)*7*t;for(let e of[`humerus`,`forearm`,`hand`,`fingers`])n[e]+=i}return n});return Sc(o[0],n,{},o[1])},speed:u/(a3*i3),stride:u,onFours:s,limbsOnGround:e=>c.flatMap(t=>[`L`,`R`].filter(n=>((e/i3+u3[t+n])%1+1)%1<a3).map(e=>d3[t].end+e))}}var y3={leg:{...d3.hind,bones:[`femur`,`tibia`,`foot`,`toes`]},arm:{...d3.front,bones:[`humerus`,`forearm`,`hand`,`fingers`]}},b3={hipL:u3.hindL,hipR:u3.hindR,shoulderL:u3.frontL,shoulderR:u3.frontR},x3=.03;function S3(e,{tilt:t,droop:n,spikeSockets:r}){let{stance:i}=T4({tilt:t,droop:n,spikeSockets:r,limbs:e}),a=dl.filter(e=>i.down.has(e)),o=e.hipL===e.hipR?0:x3*(e.hipL===`arm`?1:-1),s=e=>Math.cos(i.lean[e.startsWith(`hip`)?`hip`:`shoulder`]*n3),c=(t,n,{stride:r,heavy:a=1,limit:c=c3,amount:l=1,drop:u=0})=>{let{upper:d,lower:f,bend:p,lift:m}=y3[e[t]],h=i.reach[t],[g,_]=g3(((n+b3[t])%1+1)%1,r,m).map((e,t)=>e*l*(t?1-u:1)),v=a*(f3*Math.cos(n*4*Math.PI)+o*Math.sin((n+b3.hipL+a3/2)*2*Math.PI))*l,y=[0,1].map(e=>{let t=e?Math.sin:Math.cos;return r3[d]*t(h[d]*n3)+r3[f]*t(h[f]*n3)});return _3([0,0],[y[0]+g,y[1]+(_-v)/s(t)],r3[d],r3[f],p,c)},l=[[1,s3],[.5,.995],[0,.999]].map(([e,t])=>{let n=n=>a.every(r=>{for(let i=0;i<l3;i++)if(!c(r,i/l3,{stride:n,heavy:e,limit:t}))return!1;return!0}),r=o3;for(;r>.1&&!n(r);)r-=.05;return{stride:r,heavy:e}}).find(({stride:e})=>e>.1);if(!l)return null;let{stride:u,heavy:d}=l,f=u/(a3*i3),p=e=>a.filter(t=>((e/i3+b3[t])%1+1)%1<a3);return{poseAt:function(t,n=1,o=0){let s=t/i3,l=Math.sin(s*4*Math.PI)*n,f={...i.trunk};f.neck+=l*1.6,f.skull-=l*1.2,f.tailB-=(n+l)*.6,f.tailC-=(n+l)*1.2;let p={};for(let t of dl){let{upper:r,lower:l,bones:f}=y3[e[t]],m={...i.reach[t]};if(a.includes(t))[m[r],m[l]]=c(t,s,{stride:u,heavy:d,amount:n,drop:o});else{let e=Math.sin((s+b3[t.endsWith(`L`)?`hipL`:`hipR`])*2*Math.PI)*7*n;for(let t of f)m[t]+=e}p[t]=m}return ru({...i,trunk:f,reach:p},r)},speed:f,stride:u,onFours:a.length===4,feet:a.map(t=>y3[e[t]].bones.map(e=>wc.id(e,t))),limbsOnGround:t=>p(t).map(t=>y3[e[t]].end+t)}}var{PI:C3,abs:w3,acos:T3,atan2:E3,cos:e6,exp:t6,hypot:n6,max:J,min:r6,sign:i6,sin:a6}=Math,Y=C3/180,o6=[0,1,0],s6=(e,t,n)=>r6(n,J(t,e)),c6=(e,t,n)=>e+(t-e)*n,l6=e=>e<=0?0:e>=1?1:e*e*(3-2*e),X=(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],Z=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],u6=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],d6=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],f6=e=>n6(e[0],e[1],e[2]),p6=e=>{let t=f6(e)||1;return[e[0]/t,e[1]/t,e[2]/t]},m6=(e,t)=>T3(s6(u6(p6(e),p6(t)),-1,1)),h6=e=>e?e.isVector3?[e.x,e.y,e.z]:[e[0],e[1],e[2]]:null;function g6(e){let t=e|0,n=()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296};return n.keep=()=>{let e=t;return()=>{t=e}},n}var _6=(e,t)=>[e6(t)*e6(e),a6(t),e6(t)*a6(e)];function v6(e,t,n){let r=[-a6(e),0,e6(e)],i=[-a6(t)*e6(e),e6(t),-a6(t)*a6(e)],[a,o]=[e6(n),a6(n)];return{along:_6(e,t),dorsal:[i[0]*a-r[0]*o,i[1]*a-r[1]*o,i[2]*a-r[2]*o],lateral:[r[0]*a+i[0]*o,r[1]*a+i[1]*o,r[2]*a+i[2]*o]}}var y6={along:.97,up:-.112},b6={along:.325,up:.068},x6=[`nose`,`brow`],S6=x6.map(e=>nl[e]),C6=.45,w6=[[`neck`,.45,.42],[`neck`,.8,.32],[`skull`,0,.29],[`skull`,.5,.25],[`skull`,1,.2]],T6=[[`neck`,.75,.2],[`skull`,0,.21],[`skull`,.3,.22],[`skull`,.7,.19],[`skull`,1.06,.1],[`skull`,1,-.2]];function E6(e,t=[]){let n=(e.outline??T6).map(([t,n,r])=>{let{start:i,end:a,lateral:o=[0,0,1]}=e.segments.find(e=>e.id===t),s=Z(a,i);return X(X(i,s,n),p6(d6(o,s)),r)});for(let{id:r,at:i,direction:a}of e.spikes)t.includes(r)&&n.push(X(i,a,yc.length));return n}function eb(e){let[t,n,r]=[`neck`,`skull`,`spineB`].map(t=>e.segments.find(e=>e.id===t)),i=e=>E3(e.end[1]-e.start[1],e.end[0]-e.start[0]),a={nape:t.start,back:r.start,neckLength:t.length,skullLength:n.length,chest:i(r),angles:[0,i(t),0,i(n),0],grip:e.outline?.grip??y6},o=tb(a,a.angles);return a.floor=w6.map(([e,t,n])=>r6(n,nb(o,a,e,t)[1])),a}function tb(e,t){let n=v6(t[0],t[1],t[4]*C6),r=v6(t[2],t[3],t[4]),i=X(e.nape,n.along,e.neckLength),a=({along:t,up:n})=>X(X(i,r.along,t*e.skullLength),r.dorsal,n);return{neck:n,skull:r,occiput:i,snout:X(i,r.along,e.skullLength),grip:a(e.grip),eyes:a(b6)}}var nb=(e,t,n,r)=>n===`neck`?X(t.nape,e.neck.along,t.neckLength*r):X(e.occiput,e.skull.along,t.skullLength*r),rb={neckYaw:55,neckDown:58,neckUp:78,neckRange:[-52,98],yaw:60,bend:[-108,34],pitch:[-68,52],roll:24},ib={neckYaw:30,neckDown:0,neckUp:19,neckRange:[-90,90],yaw:36,bend:[-26,22],pitch:[-24,26],roll:14};function ab(e,t,n,r){let[,i,,a]=e.angles,o=t===ib?i:e.chest;return{neckYaw:[-t.neckYaw*Y,t.neckYaw*Y],neckPitch:[r6(i,J(o-t.neckDown*Y,t.neckRange[0]*Y)),J(i,r6(o+t.neckUp*Y,t.neckRange[1]*Y))],skullYaw:[n-t.yaw*Y,n+t.yaw*Y],skullPitch:[J(r6(t.pitch[0]*Y,a),r6(r+t.bend[0]*Y,r+a-i)),r6(J(t.pitch[1]*Y,a),J(r+t.bend[1]*Y,r+a-i))]}}function ob(e,t,n){let{neckYaw:r,neckPitch:i}=ab(e,t,0,0),[a,o]=[s6(n[0],...r),s6(n[1],...i)],{skullYaw:s,skullPitch:c}=ab(e,t,a,o);return[a,o,s6(n[2],...s),s6(n[3],...c),s6(n[4],-t.roll*Y,t.roll*Y)]}var sb=(e,t)=>w6.map(([n,r],i)=>J(0,e.floor[i]-nb(t,e,n,r)[1]));function cb(e,t,n){let r=ob(e,t,n);for(let n=0;n<160;n++){let n=sb(e,tb(e,r));if(J(...n)<1e-4)return r;let i=ob(e,t,J(n[0],n[1],n[2])>1e-4?[r[0],r[1]+.012,r[2],r[3],r[4]]:[r[0],r[1],r[2],r[3]+.015,r[4]]);i[1]===r[1]&&i[3]===r[3]&&(i[1]+=.012),r=i[1]===r[1]&&i[3]===r[3]?r.map((t,n)=>c6(t,e.angles[n],.1)):i}return e.angles.slice()}function lb(e,t){let n=t.length,r=e.map((e,n)=>[...e,t[n]]);for(let e=0;e<n;e++){let t=e;for(let i=e+1;i<n;i++)w3(r[i][e])>w3(r[t][e])&&(t=i);[r[e],r[t]]=[r[t],r[e]];for(let t=0;t<n;t++){if(t===e)continue;let i=r[t][e]/r[e][e];for(let a=e;a<=n;a++)r[t][a]-=i*r[e][a]}}return r.map((e,t)=>e[n]/e[t])}function ub(e,t,n,r,i=26){let a=r[4],o=e=>[e[0],e[1],e[0]+e[2],e[1]+e[3],a],s=Z(n,e.nape),c=X(e.nape,s,r6(1,(e.neckLength+e.skullLength+.1)/(f6(s)||1))),l=!1,u=ob(e,t,r),d=[u[0],u[1],u[2]-u[0],u[3]-u[1]],f=d.slice(),p={off:1/0,x:d};for(let r=0;r<=i;r++){r>=i*.6&&(l=!0),l&&(c=n);let a=o(d),s=tb(e,a),u=Z(s.grip,c),m=Z(s.grip,s.occiput),h=d6([-a6(a[2]),0,e6(a[2])],m),g=[d6(o6,Z(s.grip,e.nape)).map(e=>-e),X(d6([-a6(a[0]),0,e6(a[0])],Z(s.occiput,e.nape)),h),d6(o6,m).map(e=>-e),h];if(w6.forEach(([t,n],r)=>{let i=e.floor[r]-nb(s,e,t,n)[1];if(i<=0)return;let o=e6(a[1])*e.neckLength*(t===`neck`?n:1),c=t===`neck`?0:e6(a[3])*e.skullLength*n;u.push(i*2),[0,-2*(o+c),0,-2*c].forEach((e,t)=>g[t].push(e))}),l&&n6(...u)<p.off&&(p={off:n6(...u),x:d}),r===i)break;let _=l?0:.02*.75**r,v=_+2e-4+2.4*J(0,f6(u)-.25),y=[0,0,0,0],b=[0,1,2,3];for(let n=0;n<4&&b.length;n++){let n=u.map((e,t)=>e+y.reduce((e,n,r)=>e+(b.includes(r)?0:n*g[r][t]),0)),r=lb(b.map(e=>b.map(t=>g[e].reduce((e,n,r)=>e+n*g[t][r],0)+(e===t?v:0))),b.map(e=>-g[e].reduce((e,t,r)=>e+t*n[r],0)-_*(d[e]-f[e])));b.forEach((e,t)=>{y[e]=s6(r[t],-.4,.4)});let i=d.map((e,t)=>e+y[t]),a=ab(e,t,i[0],i[1]),o=[a.neckYaw,a.neckPitch,a.skullYaw.map(e=>e-i[0]),a.skullPitch.map(e=>e-i[1])],s=b.filter(e=>i[e]<o[e][0]-1e-9||i[e]>o[e][1]+1e-9);if(!s.length)break;for(let e of s)y[e]=s6(i[e],...o[e])-d[e];b=b.filter(e=>!s.includes(e))}d=d.map((e,t)=>e+y[t]);let x=J(...y.map(w3));if(l&&x<1e-7)break;x<.002&&(l=!0)}let m=cb(e,t,o(p.x)),{grip:h}=tb(e,m);return{q:m,grip:h,gap:f6(Z(h,n))}}function db(e,t,n,{neckShare:r=.34,alert:i=5*Y,side:a=0}={}){let o=e.angles.slice();for(let s=0;s<4;s++){let[s,c,l]=Z(n,tb(e,o).eyes),u=E3(l,s);a||=i6(u),w3(u)>2.6&&a&&i6(u)!==a&&(u=a*C3);let d=E3(c,n6(s,l))-5*Y,f=d-e.angles[3];o=ob(e,t,[J(r*w3(u),w3(u)-t.yaw*Y)*i6(u),e.angles[1]+i+.4*s6(f,-.9,.9),u,d,0])}return o}var fb=[[3.3,.74],[3.1,.78],[6.2,.6],[5.6,.62],[5.2,.56]],pb=[[3.7,.84],[3.7,.84],[4.6,.78],[4.6,.78],[5,.6]],mb=[[9,.9],[9,.9],[10,.85],[10,.85],[9,.8]],hb=[[4.6,.74],[4.6,.72],[5.6,.68],[5.6,.64],[5,.6]],gb=[[7,.95],[7,.95],[8,.92],[8,.92],[7,.9]],_b=(e,t,n)=>e.map(([e,r])=>[e*t,J(r,n)]),vb={lean:1.15,hesitate:1.9,coil:.24,strike:.23,lift:.95,show:1.55},yb={lean:1.6,hesitate:2.1,coil:.3,strike:.36,lift:.95,show:1.7},bb={lean:1.7,hesitate:1.3,coil:0,strike:1.5,lift:1.3,show:1.7},xb={lean:1,hesitate:1.3,coil:.22,strike:.23,lift:.8,show:1},Sb={lean:1.3,hesitate:1.4,coil:.28,strike:.34,lift:.85,show:1.1},Cb={lean:1.2,hesitate:.7,coil:0,strike:1.1,lift:.9,show:1},wb=[`lean`,`hesitate`,`coil`,`strike`,`lift`,`show`],Tb={stand:.42,fallen:.3,calm:.3},Eb=.24,e8=.07,t8={after:.3,before:.6,turn:14},n8={shut:.07,gape:.05,tug:.14,again:[.42,.56,.7]},r8=2.5,i8=7,a8=12,o8=7,s8=42,c8=1/120,l8=.6;function u8({pose:e,getPose:t=()=>e,outcome:n=`walks`,origin:r=[0,0,0],seed:i=1882,reducedMotion:a=!1,gentle:o=!1,brisk:s=!1}={}){let c=g6(i),l=n!==`walks`,u=l?ib:rb,d=a||o,[f,p,m]=s?[xb,Sb,Cb]:[vb,yb,bb],h=d?m:l?p:f,g=e=>d?_b(e,.48,1):l?_b(e,.62,.82):e,_=d?Tb.calm:l?Tb.fallen:Tb.stand,v=t(),y=eb(v),b=0,x=[0,0,0,0,0],S=[0,0,0,0,0],C=null,w=null,T=null,E=0,D={notice:.24,eyes:0,head:.6},O=0,k={goal:0,until:0,next:1.5},A={start:-9,next:1.2,slow:1},j=null,M=null,N=()=>h6(r),P=()=>x.map((e,t)=>e+y.angles[t]);function ee(e){return db(y,u,e,{side:E,alert:(l?9:5)*Y})}function te(e=1){b-A.start<.4||Object.assign(A,{start:b,slow:e,next:b+2.1+3.6*c()})}function F(e,t){if(!t){Object.assign(D,{notice:.24,eyes:0,head:.6}),[C,w,T,O]=[null,null,null,0];return}let{eyes:n,skull:r}=tb(y,P());if(!w){if(D.notice-=e,D.notice>0)return;C=X(n,r.along,f6(Z(t,n))),w=t,te()}D.eyes-=e,m6(Z(t,n),Z(w,n))>2.2*Y&&D.eyes<=0?(w=t,D.eyes=.13+.14*c()):w=X(w,Z(t,w),1-t6(-e/.3)),C=X(C,Z(w,C),1-t6(-e/.028));let i=T?m6(Z(w,n),Z(T,n)):C3;if(i>5*Y){if((O+=e)>D.head){i>22*Y&&i<C3&&c()<.6&&te(),T=w,O=0,D.head=(l?.35:.15)+.22*c();let e=E3(T[2]-n[2],T[0]-n[0]);(w3(e)<2.4||!E)&&(E=i6(e)||1)}}else O=0,T&&=X(T,Z(w,T),1-t6(-e/.8))}function I(e){if(T&&!a){if(k.next!==null&&b>k.next){let t=c()<.65&&k.goal===0?-(i6(e)||1):i6(e)||1;Object.assign(k,{goal:t*(11+7*c())*Y,until:b+1+.9*c(),next:null})}else k.next===null&&b>k.until&&Object.assign(k,{goal:0,next:b+2.6+3.5*c()})}else T||Object.assign(k,{goal:0,next:b+1.3});return k.goal-.1*e}function L(e,t,n){for(let r=0;r<5;r++){let[i,a]=t[r];S[r]+=(i*i*(e[r]-y.angles[r]-x[r])-2*a*i*S[r])*n,x[r]+=S[r]*n}}let R=e=>e.forEach((e,t)=>{x[t]=e-y.angles[t]});function ne(e){Object.assign(j,{phase:e,since:0,from:P()}),e===`hesitate`&&te()}function re(e,t,n){let{q:r}=ub(y,u,e,n,18);return p6(X(p6(Z(t,e)),tb(y,r).skull.along,-3))}function z(e,t=s8){let n=db(y,u,e,{neckShare:.5,side:E,alert:(l?14:11)*Y}),r=Z(e,tb(y,n).eyes),i=E3(r[2],r[0])+t*Y,o=E3(r[1],n6(r[0],r[2]))-(t?i8:a8)*Y,s=t?6:-(i6(i)||1)*(a?2:5);return ob(y,u,[i*.42,n[1],i,o,s*Y])}let ie=()=>j.phase===`hesitate`&&j.eye&&j.since>t8.after&&j.since<h.hesitate-t8.before;function ae(e,t,n){let r=j;r.since+=e,!r.locked&&t&&(r.target=t);let i=h[r.phase]?r6(1,r.since/h[r.phase]):1;(n||r.phase!==r.solved)&&(Object.assign(r,{solved:r.phase,natural:ee(r.target),goal:null}),[`lean`,`hesitate`,`coil`].includes(r.phase)&&(r.away=re(r.target,r.home,r.natural)));let o=e=>X(r.target,r.away,r6(e,f6(Z(r.home,r.target)))),{natural:s}=r,c=(e,t,n=14)=>(r.goal??=ub(y,u,e,[...s.slice(0,4),t],n)).q.slice(),l=-(i6(s[2])||1),f=!1;if(r.phase===`lean`)L(c(o(_),l*(a?0:9)*Y),g(pb),e),i===1&&ne(`hesitate`);else if(r.phase===`hesitate`){let t=h.hesitate-r.since,n=a?0:a6(t*2*C3*2.7)*l6((.75-t)*6)*l6(t*5),s=c(o(_-.035*n),-l*(a?0:7)*Y);s[3]+=1.6*Y*n,ie()&&(r.toEye??=ee(r.eye),s[2]+=s6(r.toEye[2]-s[2],-t8.turn*Y,t8.turn*Y),s[3]+=s6(r.toEye[3]-s[3],-t8.turn*Y,t8.turn*Y)*.6),L(s,g(pb),e),i===1&&(!r.wait?.()||r.since>h.hesitate+r.patience)&&ne(`coil`)}else if(r.phase===`coil`)L(c(o(_+(d?0:Eb*l6(i))),0),g(mb),e),i===1&&(r.locked=!0,ne(`strike`));else if(r.phase===`strike`){c(r.target,r.from[4]*.3,40);let{goal:e}=r,t=d?l6(i):i**2.3;if(R(e.q.map((e,n)=>c6(r.from[n],e,t))),i===1){R(e.q);let t=d?0:2.3/h.strike*.1;e.q.forEach((e,n)=>{S[n]=(e-r.from[n])*t}),r.contact=f=!0,r.at=e.grip,r.gap=e.gap,te(.7),ne(`lift`)}else S.fill(0)}else r.phase===`lift`&&r.since<n8.tug&&!d&&(r.goal??={q:ob(y,u,[r.from[0]*.97,r.from[1]+1.5*Y,r.from[2]*.95,r.from[3]+7*Y,r.from[4]-l*5*Y])}),r.goal??={q:z(r.eye??r.target)},r.phase===`show`&&!a&&n&&(r.goal.q=ob(y,u,r.goal.q.map((e,t)=>t===4?e+o8*Y*l6((r.since-.25)/.3):e))),L(r.goal.q,r.phase===`lift`?g(hb):d?_b(gb,.7,1):gb,e),r.phase===`lift`&&i===1?ne(`show`):r.phase===`show`&&(!r.blinked&&r.since>.75&&(r.blinked=!0,te(1.7)),i===1&&(r.done=!0));return f}function oe(e,t,n){if(b+=e,j){let r=j;if(F(e,r.contact||ie()?r.eye??r.target:r.target),ae(e,t,n))return!0}else if(M){F(e,t);let n=M.q.slice(),r=a?.4:1;if(n[1]+=1.1*Y*r*a6(b*1.45),n[3]+=.8*Y*r*a6(b*1.45-.7),n[2]+=.8*Y*r*a6(b*.43),n[4]+=.5*I(0),M.greets&&T){let e=ee(T);[[0,5],[2,16],[3,8]].forEach(([t,r])=>{n[t]+=s6(e[t]-M.q[t],-r*Y,r*Y)})}L(n,_b(fb,.6,.85),e)}else{F(e,t);let n=T?ee(T):y.angles.slice();if(n[4]+=I(n[2]),T){let e=a?.4:1;n[1]+=.5*Y*e*a6(b*1.7),n[3]+=.8*Y*e*a6(b*.9+1)*a6(b*.37),n[2]+=1.1*Y*e*a6(b*.61)*a6(b*.23+2)}L(n,g(fb),e)}return cb(y,u,P()).forEach((e,t)=>{let n=e-y.angles[t];w3(n-x[t])>1e-9&&(S[t]=0),x[t]=n}),!1}let se=()=>y.grip.hold?.gape??e8;function ce(){if(!j)return 0;let{phase:e,since:t}=j,n=h[e]?r6(1,t/h[e]):1;if(e===`coil`)return .16*l6(n);if(e===`strike`)return c6(.16,1,l6(n/.55));if(e===`lift`){let[e,n,r]=n8.again,i=d?0:.42*l6((t-e)/(n-e))*l6((r-t)/(r-n)),a=se()*l6(t/.45);return c6(1,J(n8.gape,a),l6(t/(d?.3:n8.shut)))+i}return e===`show`?se():0}function le(e){let t=e===v?y:eb(e);return ue(e,tb(t,cb(t,u,x.map((e,n)=>e+t.angles[n]))))}function ue(e,t){let n=e.segments.map(e=>e.id===`neck`?{...e,end:t.occiput,lateral:t.neck.lateral}:e.id===`skull`?{...e,start:t.occiput,end:t.snout,lateral:t.skull.lateral}:e),r=e.spikes.map(n=>S6.includes(n.id)?d8(n,e,t):n);return{...e,segments:n,spikes:r}}function de(){let e=tb(y,P()),t=N();return{pose:le(v),apply:le,eyes:function(){b>A.next&&!(j&&[`coil`,`strike`].includes(j.phase))&&te();let e=(b-A.start)/A.slow,t=e<.07?1-l6(e/.07):e<.1?0:l6((e-.1)/.17);return(l?c6(l8,.9,+!!C):1)*(j&&[`coil`,`strike`].includes(j.phase)&&!d?1.1:1)*t}(),gaze:C&&X(C,t),gape:ce(),roll:P()[4],base:y.angles,grip:{at:X(e.grip,t),...e.skull,hold:y.grip.hold,lips:y.grip.lips},head:X(e.eyes,t),phase:j?.phase??(T?`watch`:w?`glance`:`idle`)}}function fe(e,t=40){let n=Z(h6(e),N()),{grip:r,gap:i,q:a}=ub(y,u,n,ee(n),t);return{point:X(r,N()),gap:i,angles:a}}return{update(e,n=null,r=t()){v=r,y=eb(v);let i=n&&Z(h6(n),N()),a=J(1,Math.ceil(e/c8-1e-9));if(e>0)for(let t=0;t<a&&!oe(e/a,i,t===0);t++);return de()},take(e,{eye:t=null,wait:n=null,patience:r=r8}={}){let i=e=>e?Z(h6(e),N()):null;j={phase:`lean`,since:0,from:P(),home:tb(y,P()).grip,target:i(e),eye:i(t),wait:n,patience:r,locked:!1,contact:!1,done:!1,blinked:!1,at:null,gap:0};let a=j,o=wb.slice(0,wb.indexOf(`lift`)).reduce((e,t)=>e+h[t],0);return{get phase(){return a.phase},get progress(){return a.contact?1:r6(.999,(wb.slice(0,wb.indexOf(a.phase)).reduce((e,t)=>e+h[t],0)+r6(a.since,h[a.phase]))/o)},get locked(){return a.locked},get contact(){return a.contact},get done(){return a.done},get contactPoint(){return a.at&&X(a.at,N())},get missedBy(){return a.gap},get reach(){return fe(X(a.target,N())).point},set eye(e){a.eye=i(e)}}},keep(){let e=c.keep(),t=[C,w,T,E,O,b,j,v,y],n=[x,S,D,k,A].map(e=>[e,{...e}]);return()=>{e(),[C,w,T,E,O,b,j,v,y]=t;for(let[e,t]of n)Object.assign(e,t)}},letGo(){j=null},stop(){S.fill(0)},rest(e){j=null,M={q:e.slice(),greets:!1},R(e),S.fill(0),F(0,null)},set greets(e){M&&(M.greets=e)},hold(e){let t=cb(y,u,e);return{...tb(y,t),q:t,nape:y.nape,neckLength:y.neckLength,skullLength:y.skullLength}},get basePose(){return v},bend:e=>ue(v,tb(y,e)),reachTo:fe,posesFor:function(e){let t=Z(h6(e),N()),n=ee(t),r=tb(y,P()).grip,i=re(t,r,n);return[_,_+(d?0:Eb),0].map(e=>ue(v,tb(y,ub(y,u,X(t,i,r6(e,f6(Z(r,t)))),n,18).q)))},faceTo:function(e,t=s8){let n=tb(y,cb(y,u,z(Z(h6(e),N()),t))),r=N();return{eyes:X(n.eyes,r),grip:{at:X(n.grip,r),...n.skull,hold:y.grip.hold,lips:y.grip.lips},pose:ue(v,n)}},stretches:function(){let e=[],t=l?[-44,-22,0,22,44]:[-80,-60,-40,-20,0,20,40,60,80];for(let n of t)for(let t of l?[10,17]:[-34,-22,-10]){let r=y.angles[1]+t*Y,i=cb(y,u,[n*.5*Y,r,n*Y,s6(r-12*Y,-30*Y,14*Y),0]),a=tb(y,i),o=N();e.push({turn:i[2],lower:t-(l?10:-22),grip:X(a.grip,o),eyes:X(a.eyes,o),angles:i,occiput:X(a.occiput,o),nape:X(y.nape,o),back:X(y.back,o),along:a.skull.along})}return e},origin:N,seconds:{...h,toContact:wb.slice(0,4).reduce((e,t)=>e+h[t],0),total:wb.reduce((e,t)=>e+h[t],0)},fallen:l}}function d8(e,t,n){let r=t.segments.find(e=>e.id===`skull`),i=v6(0,E3(r.end[1]-r.start[1],r.end[0]-r.start[0]),0),a=e=>{let[t,r,a]=[u6(e,i.along),u6(e,i.dorsal),u6(e,i.lateral)];return X(X(X([0,0,0],n.skull.along,t),n.skull.dorsal,r),n.skull.lateral,a)};return{...e,at:X(n.occiput,a(Z(e.at,r.start))),direction:a(e.direction),lateral:n.skull.lateral}}var f8=[[`femur`,`tibia`,`foot`,`toes`],[`humerus`,`forearm`,`hand`,`fingers`]],p8=.45;function m8(e,t){let n=e.onFours?f8:f8.slice(0,1),r=e.feet??n.flatMap(e=>[`L`,`R`].map(t=>e.map(e=>e+t))),i=tl.filter(n=>e.poseAt(t).spikes.some(e=>e.id===nl[n])),a=(e,[,,t,n])=>{let r=t=>e.segments.find(e=>e.id===t);return r6(r(t).end[1],r(n).end[1])},o=null;for(let n=.2;n<=.5;n+=.01){let i=e.poseAt(t+n*i3),s=J(...r.map(e=>a(i,e)))+.2*n;(!o||s<o.cost)&&(o={cost:s,ahead:n})}let s=o.ahead*i3,c=2*s,l=0,u=0;return{seconds:c+p8*.6,update(n){l+=n;let o=r6(1,l/c),d=2*s*(o-o**3+o**4/2),f=e.speed*(d-u);u=d;let p=l6((l-c+p8*.4)/p8),m=e.poseAt(t+u,1,p);if(p>0&&!e.feet){for(let e of r)m=g8(m,e,a(m,e)*p);m=il(m,i)}return{pose:m,dx:f,time:t+u,stopped:p===1}}}}function h8(e,t){let n=Array.from({length:16},(e,n)=>t+n/16*i3),r=n.map(t=>m8(e,t).seconds);return n[r.indexOf(r6(...r))]}function g8(e,[t,n,...r],i){if(i<1e-4)return e;let a=t=>e.segments.find(e=>e.id===t),[o,s]=[a(t),a(n)],[c,l,u]=[o.start,o.end,s.end],d=[u[0],u[1]-i],f=r6(n6(d[0]-c[0],d[1]-c[1]),(o.length+s.length)*.9999),p=i6((u[0]-c[0])*(l[1]-c[1])-(u[1]-c[1])*(l[0]-c[0]))||1,m=E3(d[1]-c[1],d[0]-c[0])+p*T3(s6((o.length**2+f*f-s.length**2)/(2*o.length*f),-1,1)),h=[c[0]+o.length*e6(m),c[1]+o.length*a6(m),c[2]],g=X(h,p6([d[0]-h[0],d[1]-h[1],0]),s.length),_=Z(g,u);return{...e,segments:e.segments.map(e=>e.id===t?{...e,end:h}:e.id===n?{...e,start:h,end:g}:r.includes(e.id)?{...e,start:X(e.start,_),end:X(e.end,_)}:e)}}function _8(e,t){let n=_6(e,-t),r=p6([-n[2],0,n[0]]);return{forward:n,right:r,up:d6(r,n)}}var v8=({projectionMatrix:{elements:e}})=>({width:1/e[0],height:1/e[5],shift:[e[8],e[9]]}),y8=({forward:e,right:t,up:n},[r,i],{width:a,height:o,shift:s})=>X(X(e,t,(r+s[0])*a),n,(i+s[1])*o);function b8({position:e,axes:t,lens:n},r){let i=Z(r,e),a=u6(i,t.forward),o=J(.05,a);return[u6(i,t.right)/(o*n.width)-n.shift[0],u6(i,t.up)/(o*n.height)-n.shift[1],a]}var x8={low:.3,high:8,back:-2.1,front:16},S8=.42,C8=[.95,.93],w8=[.8,.15],T8=1.3;function E8({grab:e,axes:t,lens:n},r,i){let a=0;for(let o of i){let i=Z(o,e),s=u6(i,t.forward);[[u6(i,t.right),n.width,0],[u6(i,t.up),n.height,1]].forEach(([e,t,i])=>{let o=i6(e)||1,c=C8[i]+o*n.shift[i],l=C8[i]-o*r[i];a=J(a,(w3(e)-c*t*s)/(t*J(.03,l)),.6-s)})}return a}function ex(e,t,n){let r=1/0;for(let[i,a,o]of[[1,n.low,n.high],[2,n.back,n.front]])t[i]>1e-6&&(r=r6(r,(e[i]-a)/t[i])),t[i]<-1e-6&&(r=r6(r,(e[i]-o)/t[i]));return r*.999}function tx(e,{cursor:t,lens:n,from:r,horns:i=[],bounds:a=x8}){let o=.85/(2*S8*r6(n.width,n.height)),s=E3(r.forward[2],r.forward[0]),c=-Math.asin(s6(p6(r.forward)[1],-1,1)),l=(e,t)=>J(0,w3(e)-t),u=e.stretches(),d=[];for(let e=-112;e<=112;e+=8)for(let r of[-16,-8,0,8,16,26]){let i=_8(s+e*Y,r*Y),f=y8(i,t,n);for(let t of u)for(let s of[.82,1,1.25]){let u=o*s,p=X(t.grip,f,-u);if(p[1]<a.low||p[1]>a.high||p[2]<a.back||p[2]>a.front)continue;let[m,h,g,_]=[t.eyes,t.occiput,t.nape,t.back].map(e=>b8({position:p,axes:i,lens:n},e));if(m[2]<1||h[2]<1||g[2]<.8)continue;let v=m6([t.along[0],0,t.along[2]],[-f[0],0,-f[2]])/Y,y=30*(l(m[0],.76)+l(m[1],.72))+6*(l(h[0],.9)+l(h[1],.9))+4*l(g[0],.85)+1.5*l(_[0],1)+.9*l(g[1],1.1)+(w3(v-44)/40)**2+(e/90)**2+.25*((r*Y-c)/.3)**2+.5*(t.turn/1.2)**2+.12*(t.lower/12)**2+1.2*(s-1)**2;d.push({cost:y,grab:t.grip,position:p,depth:u,axes:i,ray:f})}}let f=new Map,p=t=>(f.has(t)||f.set(t,e.posesFor(t).flatMap(e=>E6(e,i)).map(t=>X(t,e.origin()))),f.get(t)),m=null;for(let e of d.sort((e,t)=>e.cost-t.cost)){if(m&&e.cost>=m.cost)break;let r=E8({...e,lens:n},t,p(e.grab)),i=J(e.depth,r6(r,e.depth*2.3,ex(e.grab,e.ray,a))),o=e.cost+1.2*(i/e.depth-1)**2+8*J(0,r/i-1);(!m||o<m.cost)&&(m={...e,cost:o,depth:i,position:X(e.grab,e.ray,-i)})}if(!m)return null;let{cost:h,grab:g,position:_,depth:v,axes:y}=m;return{cost:h,grab:g,position:_,depth:v,axes:y,forward:y.forward,lens:n}}function nx(e,{position:t,axes:n,lens:r,depth:i},a){let o=y8(n,a,r),s=null;for(let n of[1,.9,1.1,.8,1.2,.7]){let r=X(t,o,i*n),{point:a,gap:c}=e.reachTo(r,20),l=c+.12*w3(n-1);if((!s||l<s.cost)&&(s={cost:l,point:r,touch:a,gap:c}),c<.002)break}return{point:s.point,touch:s.touch,gap:s.gap,short:s.gap<.002?[0,0,0]:Z(s.touch,s.point)}}var rx={spineA:.62,spineB:.58,tailA:.4,tailB:.25,tailC:.15,neck:.33,skull:.21,humerus:.24,forearm:.16,hand:.14,fingers:.12,femur:.34,tibia:.2,foot:.14,toes:.14},ix={gap:.46,clear:.1,facing:66,behind:-5},ax={from:14,tilt:10,droop:6};function ox(e,t,n){let r=Z(n,t);return f6(Z(e,X(t,r,s6(u6(Z(e,t),r)/u6(r,r),0,1))))}function sx(e,{figure:t,face:n,direction:r,aspect:i,horns:a=[]}){let o=p6(r),s=_8(E3(-o[2],-o[0]),Math.asin(o[1])),c=p6([o[0],0,o[2]]),l=e=>{let t=Z(e,n);return[u6(t,s.right),u6(t,s.up),u6(t,s.forward)]},u=(e,t)=>e.filter((n,r)=>r%J(1,Math.floor(e.length/t))===0),[d,f]=[u(t,160),u(t,50)],p=d.map(l),m=(e,t)=>[r6(...e.map(e=>e[t])),J(...e.map(e=>e[t]))],[h,g]=[m(t.map(l),0),m(t.map(l),1)],_=p.reduce((e,t)=>e+t[2],0)/p.length,v=e.basePose.segments.filter(e=>e.id!==`neck`&&e.id!==`skull`).map(e=>({...e,bulk:rx[e.bone]??.2})),y=new Map,b=null;function x(t,r,a,o,u,m){let x=X([c[0]*e6(t),0,c[2]*e6(t)],s.right,-a6(t)),S=[x[0]*e6(r),a6(r),x[2]*e6(r)],C=X(X(X(n,S,-o),o6,u),c,-m),w=[r,a,C[1].toFixed(3)].join();if(!y.has(w)){let t=e.hold([a*.55,0,a,r,0]),n=s6((C[1]-(t.grip[1]-t.occiput[1])-t.nape[1])/t.neckLength,-1,1);y.set(w,e.hold([a*.55,Math.asin(n),a,r,-.09*i6(a||1)]))}let T=y.get(w),E=E3(S[2],S[0])-E3(T.skull.along[2],T.skull.along[0]),[D,O]=[e6(E),a6(E)],k=e=>[e[0]*D-e[2]*O,e[1],e[0]*O+e[2]*D],A=k(T.grip),j=[C[0]-A[0],0,C[2]-A[2]],M=e=>X(k(e),j),[N,P,ee,te,F]=[T.grip,T.eyes,T.occiput,T.nape,T.snout].map(M),I=m6(Z(n,P),Z(F,ee))/Y,L=f6(Z(n,N)),R=1.4*((L-ix.gap)/.25)**2+(I/24)**2+((t/Y-ix.facing)/30)**2+.25*(a/(40*Y))**2+.15*((r/Y+18)/25)**2;if(b&&R>b.cost)return;let[ne,re,z]=[l(F),l(ee),l(te)],ie=l(X(ee,o6,.24)),ae=[r6(h[0],ne[0],re[0]-.1),J(h[1],ne[0],re[0]+.2)],oe=[r6(g[0],ne[1]-.2),J(g[1],ne[1]+.15,ie[1])],se=1/J((ae[1]-ae[0])/i,oe[1]-oe[0])*J((h[1]-h[0])/i,g[1]-g[0]);if(R+=9*(1-se)**2+2.5*(1-se),R+=6*J(0,_+.1-z[2])+6*J(0,_-.35-re[2]),!(b&&R>b.cost)){for(let e of p){let t=J(0,.2-ox([e[0],e[1],0],[ne[0],ne[1],0],[re[0],re[1],0]));R+=t*12/p.length*8}if(!(b&&R>b.cost)){for(let e of d){let t=r6(ox(e,ee,F)-rx.skull,ox(e,te,ee)-rx.neck);R+=60*J(0,ix.clear-t)**2,t<0&&(R+=.4)}if(!(b&&R>b.cost)){for(let e of v){let[t,n]=[M(e.start),M(e.end)];R+=3*J(0,ix.behind-r6(t[2],n[2])+e.bulk),R+=4*J(0,_-.2-l(t)[2]+e.bulk*.5);for(let r of f)R+=20*J(0,e.bulk+ix.clear-ox(r,t,n))**2;if(R>(b?.cost??1/0))return}b={cost:R,q:T.q,heading:E,at:[j[0],j[2]],place3:M,share:se,apart:L,off:I}}}}}for(let e of[66,52,80,38,94,24])for(let t of[-18,-6,-30,4,-42,-56])for(let n of[0,-20,20,-45,45,-70,70])for(let r of[.46,.34,.62])for(let i of[0,.18,.36,-.12])for(let a of[0,.22,.45])x(e*Y,t*Y,n*Y,r,i,a);let S=E6(e.bend(b.q),a).map(b.place3);return{...b,outline:S}}var cx=e=>new H(e[0],e[1],e[2]),lx=(e,t)=>{let[n,r]=[cx(e),cx(t)];return new ue().setFromRotationMatrix(new be().makeBasis(new H().crossVectors(n,r),n,r))};function ux(e){let{radius:t}=e.geometry.parameters,n=new an(new nt(t*gx.size,20),new ae({transparent:!0,opacity:0,depthWrite:!1,fog:!1}));return n.visible=!1,n.frustumCulled=!1,n.onBeforeRender=(r,i,a)=>{let o=new H().setFromMatrixPosition(e.matrixWorld),[s,c]=[0,1].map(e=>new H().setFromMatrixColumn(a.matrixWorld,e)),l=new H(0,1,0).transformDirection(e.matrixWorld).add(new H().setFromMatrixPosition(a.matrixWorld).sub(o).normalize().multiplyScalar(gx.towards)).normalize().addScaledVector(c,gx.up).addScaledVector(s,gx.side).normalize();n.matrixWorld.compose(o.addScaledVector(l,t*1.02),new ue().setFromUnitVectors(new H(0,0,1),l),new H(1,1,1))},e.add(n),n}var dx=6,fx={apart:.2,deep:.05,round:.4,reach:.5,from:.03,full:.4,shade:1,least:.006},px={along:.1,up:-.09,degrees:17},mx=27*Y,hx={shade:.74,edges:1.5,floor:2.4,eyes:2},gx={size:.14,up:.18,side:.24,towards:.3};function _x({flesh:e=null,view:t=null,pose:n,style:r=`modern`,placements:i={}}){let a=n.segments.findIndex(e=>e.id===`neck`),o=n.segments.findIndex(e=>e.id===`skull`),{neckLength:s,skullLength:c,angles:l}=eb(n),u=e?.mesh?.skeleton?.bones,d=u?.[o],f=d?function(e,t){return vx.has(e)||vx.set(e,bx(e,t)),vx.get(e)}(e.mesh,{neckAt:a,skullAt:o,pose:n,style:r}):null,p=[];d?.traverse(e=>{e.isMesh&&e.parent.children.length===3&&e.parent.children[0]===e&&p.push({globe:e,rest:e.quaternion.clone()})});let m=new H(0,1,0);for(let{globe:e}of p)e.userData.glint??=ux(e);let h=e=>e&&t?.group.children.find(t=>t.userData.piece===e)||null,g=h(`head`),_=x6.map(e=>[nl[e],h(i[e])]).filter(([,e])=>e);function v(e){if(!p.length)return;d.updateWorldMatrix(!0,!1);let t=e&&d.worldToLocal(cx(e));for(let{globe:e,rest:n}of p){if(e.quaternion.copy(n),!t)continue;let r=m.clone().applyQuaternion(n),i=t.clone().sub(e.parent.position).normalize(),a=r.angleTo(i),o=new H().crossVectors(r,i);o.lengthSq()<1e-10||e.quaternion.premultiply(new ue().setFromAxisAngle(o.normalize(),mx*Math.tanh(a/(mx*1.6))))}}let y=null;function b(t){if(!y){let t=e.mesh;for(;t.parent;)t=t.parent;y=[],t.traverse(e=>{(e.isSpotLight&&e.castShadow||e.isHemisphereLight)&&y.push(e)}),e.mesh.onAfterRender=()=>b(0)}for(let e of y)e.isHemisphereLight?(e.userData.floor??=e.groundColor.clone(),e.groundColor.copy(e.userData.floor).multiplyScalar(c6(1,hx.floor,t))):(e.userData.edges??=e.shadow.radius,e.shadow.radius=e.userData.edges*c6(1,hx.edges,t),e.shadow.intensity=c6(1,hx.shade,t))}function x(e){for(let{globe:t}of p)t.userData.iris??=t.material.color.clone(),t.material.color.copy(t.userData.iris).multiplyScalar(c6(1,hx.eyes,e)),t.userData.glint.material.opacity=e,t.userData.glint.visible=e>0}return{dress(t){let{segments:n,spikes:r}=t.pose,[i,d]=[n[a],n[o]],p=e=>p6(Z(e.end,e.start)),m=[[a,i],[o,d]].map(([e,t])=>[e,lx(p(t),t.lateral)]);if(u){for(let[e,t]of m)u[e].quaternion.copy(t);f?.bend(i,d,m[0][1],m[1][1],t,{rest:l,neckLength:s,skullLength:c}),e.eyes=t.eyes,v(t.gaze),x(t.close??0),t.close&&b(t.close)}else e&&`gape`in e&&(e.gape=t.gape);g&&m.forEach(([,e],t)=>g.children[t]?.quaternion.copy(e));for(let[e,t]of _){let{at:n,direction:i,lateral:a}=r.find(t=>t.id===e);t.children[0].position.copy(cx(n)),t.children[0].quaternion.copy(lx(p6(i),a))}}}}var vx=new WeakMap;function yx(e,{neck:t,direction:n,neckAt:r,skullAt:i}){let{position:a,normal:o,aHead:s,skinIndex:c,skinWeight:l}=e.attributes,u=[];for(let e=0;e<a.count;e++){let[o,s]=[0,0];for(let t=e*4;t<e*4+4;t++)c.array[t]===r&&(o+=l.array[t]),c.array[t]===i&&(s+=l.array[t]);if(o<.05)continue;let d=Z([a.getX(e),a.getY(e),a.getZ(e)],t.start),f=u6(d,n),p=X(d,n,-f),m=E3(p[2],p[1]),h=.32*a6(m*2+f*5)+.22*a6(m*5-f*9+1)+.12*a6(m*9+f*17),g=C3*(f/fx.apart+h),_=n6(e6(g),fx.round);u.push({v:e,share:l6(o*1.4)*(1-.6*s),out:fx.deep*(_-.8),tilt:C3*a6(g)*e6(g)/_*(fx.deep/fx.apart)*fx.shade,lever:d6(n,p).map(e=>e/fx.reach),near:Array.from({length:7},(e,n)=>J(0,1-w3(f-n/dx*t.length)/fx.reach))})}if(!u.length)return()=>{};let d=u.length,f=(e,t)=>Float32Array.from({length:d*e},(n,r)=>t(u[Math.floor(r/e)],r%e)),p=Uint32Array.from(u,({v:e})=>e),[m,h,g]=[`share`,`out`,`tilt`].map(e=>f(1,t=>t[e])),_=f(3,(e,t)=>e.lever[t]),v=f(7,(e,t)=>e.near[t]),[y,b,x]=[a,o,s].map(({array:e})=>e.slice()),S=new Uint8Array(d),[C,w]=[p[0],p.at(-1)],[T,E]=[new ue,new ue],[D,O]=[new Float32Array(21),new Float32Array(21).fill(9)];return e=>{let t=0;for(let n=0;n<7;n++){T.copy(E.copy(e[n]).invert()).multiply(e[n+1]),T.w<0&&T.set(-T.x,-T.y,-T.z,-T.w);let r=n6(T.x,T.y,T.z),i=r>1e-9?2*E3(r,T.w)/r:2;[D[n*3],D[n*3+1],D[n*3+2]]=[T.x*i,T.y*i,T.z*i];for(let e=n*3;e<n*3+3;e++)t=J(t,w3(D[e]-O[e]))}if(t<fx.least)return;O.set(D);let[r,i,c]=[a.array,o.array,s.array],[l,u,f]=n;for(let e=0;e<d;e++){let t=0,n=0,a=0;for(let r=0;r<7;r++){let i=v[e*7+r];i!==0&&(t+=D[r*3]*i,n+=D[r*3+1]*i,a+=D[r*3+2]*i)}let o=t*_[e*3]+n*_[e*3+1]+a*_[e*3+2];if(o<=fx.from&&!S[e])continue;let s=m[e]*l6((o-fx.from)/(fx.full-fx.from));S[e]=+(s>0);let d=p[e]*3,C=g[e]*s,w=b[d],T=b[d+1],E=b[d+2],O=h[e]*s;r[d]=y[d]+w*O,r[d+1]=y[d+1]+T*O,r[d+2]=y[d+2]+E*O;let k=w+l*C,A=T+u*C,j=E+f*C,M=Math.sqrt(k*k+A*A+j*j)||1;i[d]=k/M,i[d+1]=A/M,i[d+2]=j/M;let N=p[e]*4;x[N+3]||(c[N+1]=x[N+1]-.4*s)}for(let e of[a,o,s])e.clearUpdateRanges(),e.addUpdateRange(C*e.itemSize,(w-C+1)*e.itemSize),e.needsUpdate=!0}}function bx(e,{neckAt:t,skullAt:n,pose:r,style:i}){let{geometry:a,skeleton:o}=e,{skinIndex:s,skinWeight:c,position:l,aHead:u}=a.attributes;if(!s||!u)return null;let d=o.bones.length,f=o.bones[n],p=Array.from({length:dx},()=>Object.assign(new gt,{matrixAutoUpdate:!1})),m=new gt,h=new H(-px.up,px.along*r.segments[n].length,0);m.position.copy(h),f.add(m),f.parent.add(...p);let{lips:g}=vf(r,i),_=e=>{let t=s6(g.findIndex(([t])=>t>e),0,g.length-1);if(e>=g.at(-1)[0])return g.at(-1)[1];if(t===0)return g[0][1];let[[n,r],[i,a]]=[g[t-1],g[t]];return c6(r,a,(e-n)/(i-n))},v=r.segments[t],y=p6(Z(v.end,v.start)),b=yx(a,{neck:v,direction:y,neckAt:t,skullAt:n}),[x,C]=[s.array.slice(),c.array.slice()];for(let e=0;e<l.count;e++){let r=new Map;for(let t=e*4;t<e*4+4;t++)C[t]>0&&r.set(x[t],(r.get(x[t])??0)+C[t]);let[i,a]=[r.get(t),r.get(n)];if(!i&&!a)continue;if(i){let n=s6(u6(Z([l.getX(e),l.getY(e),l.getZ(e)],v.start),y)/v.length*dx-.5,0,5),a=r6(4,Math.floor(n));r.delete(t),r.set(d+a,i*(1-(n-a))),r.set(d+a+1,i*(n-a))}if(a){let[t,i]=[u.getX(e),u.getY(e)],o=i<_(t)?l6((t-px.along)/.24):0;o>0&&(r.set(n,a*(1-o)),r.set(d+dx,a*o))}let o=[...r].sort((e,t)=>t[1]-e[1]).slice(0,4),s=o.reduce((e,[,t])=>e+t,0);for(let t=0;t<4;t++)[x[e*4+t],C[e*4+t]]=o[t]?[o[t][0],o[t][1]/s]:[0,0]}a.setAttribute(`skinIndex`,new dt(x,4)),a.setAttribute(`skinWeight`,new dt(C,4));let w=[...o.boneInverses,...p.map(()=>o.boneInverses[t].clone()),new be().makeTranslation(-h.x,-h.y,-h.z).multiply(o.boneInverses[n])];e.bind(new S([...o.bones,...p,m],w),e.bindMatrix),o.dispose();let T=new H(0,1,0),E=[t,n].map(e=>lx(p6(Z(r.segments[e].end,r.segments[e].start)),[0,0,1]).invert());return{bend(e,t,n,r,i,{rest:a,neckLength:o}){m.rotation.z=px.degrees*Y*i.gape*-1;let s=p6(Z(e.end,e.start)),[,c,,l]=i.base,u=_6(0,c),d=lx(u,[0,0,1]).invert().multiply(lx(_6(0,l),[0,0,1])),f=n.clone().multiply(d),h=r.clone().multiply(f.invert()),g=p6(X(s,Z(u,s),.62)),_=new ue().slerp(h,.5),v=h6(cx(s).applyQuaternion(_)),y=i.roll,x=[lx(u,[0,0,1])];p.forEach((t,r)=>{let i=(r+.5)/dx,[a,c]=[i*i,i*i*i],l=X(X(X(X([0,0,0],e.start,2*c-3*a+1),g,(c-2*a+i)*o),e.end,3*a-2*c),v,(c-a)*o),u=p6(X(X(X(X([0,0,0],e.start,6*a-6*i),g,(3*a-4*i+1)*o),e.end,6*i-6*a),v,(3*a-2*i)*o)),d=new ue().setFromUnitVectors(cx(s),cx(u)).multiply(n).multiply(new ue().setFromAxisAngle(T,-y*(i*.9-C6))),f=cx(l).sub(new H(0,i*o,0).applyQuaternion(d));t.matrix.compose(f,d,new H(1,1,1)),t.matrixWorldNeedsUpdate=!0,x.push(d)}),b([...x.map(e=>e.multiply(E[0])),r.clone().multiply(E[1])])}}}var xx={built:.106,pixels:20.27,early:34,lean:E3(8.05,18.6),at:[8.05/20.27,18.6/20.27],held:.37,heldLean:44*Y,wings:{along:.24,out:.33}},Sx={built:.106,pixels:58,early:58,lean:0,at:[0,.5],held:.31,heldLean:26*Y,wings:{along:.5,out:.32}},Cx={ahead:.05,up:0,near:.02,share:.12,towards:.12,pull:.7,inside:0},wx={left:-80,right:24,fallen:[-52,6],near:1.6,far:5},Tx=1.45,Ex=.4,e5={half:.12,front:.08},t5=.14,n5={turn:17*Y,beats:36,fades:10};function r5({touch:e=!1}={}){let t=e?Sx:xx,n=new ce;n.name=`cursor`,n.visible=!1;let{rim:r,face:i}=(e?wy:Sy)(t.built),a={value:0},o={value:0},s=Cx,c=new H,l=[1315086,0xffffff].map(e=>new ae({color:e,toneMapped:!1,fog:!1,transparent:!0}));[r,i].forEach((e,r)=>{let i=new an(e,l[r]);i.castShadow=!0,i.onBeforeRender=(e,r,i)=>{let l=l6(n.scale.x*t.built/t.held);a.value=(s===Cx?l:1)*s.pull/t.built/i.position.distanceTo(n.getWorldPosition(c)),o.value=s.inside*t.built},n.add(i)});for(let e of l)e.onBeforeCompile=e=>{Object.assign(e.uniforms,{pull:a,inside:o}),e.vertexShader=`uniform float inside;
varying vec4 vNearer;
${e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
  vNearer = vec4(position.y - inside, mvPosition.z, projectionMatrix[2].z, projectionMatrix[3].z);`)}`,e.fragmentShader=`uniform float pull;
varying vec4 vNearer;
${e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
  float nearer = vNearer.y / (1.0 + pull * max(0.0, vNearer.x));
  gl_FragDepth = 0.5 - 0.5 * (vNearer.z * nearer + vNearer.w) / nearer;`)}`};return{group:n,mark:t,lengthAt:(e,n,r,i=t.pixels)=>i*2*e*v8(n).height/r,face(e,r,i,a=.5){n.quaternion.copy(i.quaternion).multiply(new ue().setFromAxisAngle(new H(0,0,1),t.lean)),n.scale.setScalar(r/t.built),n.position.copy(e).addScaledVector(c.set(0,1,0).applyQuaternion(n.quaternion),-r*a)},set hold(e){s=e},get opacity(){return n.visible?l[0].opacity:0},set opacity(e){for(let t of l)t.opacity=e;n.visible=e>.003},dispose(){n.removeFromParent();for(let e of[r,i,...l])e.dispose()}}}function i5(e){let t={x:null,y:null,touch:!1},n=e=>{e.isPrimary&&Object.assign(t,{x:e.clientX,y:e.clientY,touch:e.pointerType===`touch`})},r=[`pointermove`,`pointerdown`];for(let e of r)window.addEventListener(e,n,{capture:!0,passive:!0});return{get touch(){return t.touch},get cursor(){if(t.x===null)return null;let n=e.getBoundingClientRect();return[(t.x-n.left)/n.width*2-1,1-(t.y-n.top)/n.height*2]},dispose(){for(let e of r)window.removeEventListener(e,n,{capture:!0})}}}var a5=[[0,1,0],[0,-1,0],[1,0,0],[-1,0,0],[0,0,1],[0,0,-1]],o5=.9,s5=1.01,c5=.12,l5=[.2,.02],u5={notice:2.1,flight:1.7},d5={notice:1.1,flight:1.3},f5=1,p5=.93,m5=1.1,h5=.7;function g5({stage:e,view:t,flesh:n,pose:r,style:i=`modern`,placements:a={},standing:o=r,outcome:s=`walks`,walk:c=null,time:l=0,shape:u=e=>e,advance:d=()=>{},pointer:f=null,audio:p=null,reducedMotion:m=!1,seed:h=1882,touch:g=!1,brisk:_=!1}){let{notice:v,flight:y}=_?d5:u5,{camera:b,controls:x,scene:S}=e,C=e.renderer.domElement,w=f??i5(C),T=c&&m8(c,l),E=u(T?c.poseAt(l):o),D=null,O=null,k=new H,A=()=>O?k.set(0,0,0):k.copy(t.group.position);A();let j=u8({getPose:()=>E,outcome:s,origin:k,seed:h,reducedMotion:m,brisk:_}),M=_x({flesh:n,view:t,pose:r,style:i,placements:a}),N=r5({touch:g}),{mark:P}=N;S.add(N.group);let ee=0,te=!T,F=null,I=null,L=null,R=null,ne=null,re=0,z=0,ie=null,ae=null,oe=!1,se=null,ce=!1,le=!1,de=0,fe=x6.filter(e=>a[e]).map(e=>nl[e]),pe=x.maxPolarAngle,me=x.enabled,{cursor:he}=C.style;C.style.cursor=`default`;let ge=()=>{let e=w.cursor;return!e||w.touch&&J(...e.map(w3))>1?null:e.map(e=>s6(e,-.9,o5))},_e=(e,t)=>{let[n,r]=[P.at[0]-t5*a6(P.lean),P.at[1]-t5*e6(P.lean)].map(e=>e*t*2);return[e[0]+n/C.clientWidth,e[1]-r/C.clientHeight]},ve=()=>g||w.touch||!ge(),ye=()=>ve()?P.early:P.pixels;function xe(){let e=b.getWorldDirection(new H),t=E3(e.z,e.x);return{position:h6(b.position),forward:h6(e),axes:_8(t,-Math.asin(s6(e.y,-1,1))),lens:v8(b)}}function Se(){x.dispatchEvent({type:`start`}),x.enabled=!1,Object.assign(x,{minDistance:0,maxDistance:1/0,maxPolarAngle:C3-.05});let e=_e(ge()??l5,ye());F=tx(j,{cursor:e,lens:v8(b),from:xe(),horns:fe}),de=0;let t=x.target.clone();I={time:0,from:b.position.clone(),target:t,distance:b.position.distanceTo(t)},!ce&&!L&&(ce=we())}function Ce(e){let n=xe(),r=h6(t.group.position),{lateral:i=[0,0,1]}=e.segments.find(e=>e.id===`skull`),a=E6(e).flatMap(e=>[X(e,i,c5),X(e,i,-.12)]);return[...E6(e,fe),...a].some(e=>{let[t,i,a]=b8(n,X(e,r));return a<.05||J(w3(t),w3(i))>s5})}function we(){let e=j.keep(),t=[F,I,L,se,re,z,de,E],[n,r,i]=[b.position,b.quaternion,x.target].map(e=>e.clone()),[a,o]=[ge(),ye()],s=!F&&c&&m8(c,l);[F,I,le]=[F&&{...F},I&&{...I},!0];let d=Ce(se?.pose??E);for(let e=F?4:v;e>0&&!d&&(!L||L.phase===`lean`);e-=1/30)s&&(E=u(s.update(1/30).pose)),F&&Ee(1/30,a,o),se=j.update(1/30,et(a,o).target,E),d=Ce(se.pose);return e(),[F,I,L,se,re,z,de,E]=t,le=!1,b.position.copy(n),b.quaternion.copy(r),x.target.copy(i),b.updateMatrixWorld(),d}function Te(n=0){let r=h6(t.group.position),i=E.segments.flatMap(({bone:e,start:t,end:n})=>[t,n].flatMap(t=>a5.map(n=>X(t,n,rx[e])))),a=[E6(E,fe),E6(j.faceTo(b.position,0).pose,fe)].flat(),o=[...i,...a].map(([e,t,n])=>cx(X([e,J(0,t),n],r)));e.frame(o,b.position.clone().sub(x.target),n)}function Ee(e,t,n){let r=_e(t??l5,n),{short:i,gap:a}=nx(j,F,r);(de=a>h5?de+e:0)>.25&&!le?Se():a>.002&&a<=h5&&(F.position=X(F.position,i)),tt(e,r)}function et(e,t){if(!F||I.time<y*.55){let t=se?cx(se.head):b.position.clone().add(b.getWorldDirection(new H)),n=e||F?function(e,t,n){let r=new H(t[0],t[1],.5).unproject(e).sub(e.position).normalize(),i=e.position.distanceTo(n);return r.multiplyScalar(i-s6(.32*i,.8,3.4)).add(e.position)}(b,e??l5,t):b.position;return{target:n,pointed:h6(n)}}let n=xe(),r=F.depth+u6(Z(F.position,n.position),n.axes.forward),i=nx(j,{...n,depth:r},_e(e??l5,t));return L||=(le||p?.breath(),j.take(i.touch,{eye:b.position,wait:()=>!lt()})),{target:i.touch,pointed:i.point}}function tt(e,n){Object.assign(x,{minDistance:0,maxDistance:1/0});let r=y8(F.axes,n,F.lens);if(se){let e=E6(se.pose,fe).map(e=>X(e,h6(t.group.position))),i=X(F.position,r,F.depth);z=s6(r6(E8({...F,grab:i},n,e),F.depth*2.3,ex(i,r,x8))-F.depth,0,1/0)}re+=(z-re)*(m||!I.time?1:1-t6(-e*(z>re?7:2.6)));let i=cx(X(F.position,r,-re)),a=cx(F.forward);I.time+=e;let o=m?1:r6(1,I.time/y),s=o*o*o*(o*(6*o-15)+10);I.behind&&b.position.addScaledVector(b.getWorldDirection(new H),I.behind),o<1?(b.position.lerpVectors(I.from,i,s),x.target.lerpVectors(I.target,i.addScaledVector(a,F.depth),s)):(b.position.lerp(i,I.landed?1-t6(-e*5):1),I.landed=!0,I.steady=b.position.distanceTo(i)<.03,x.target.copy(b.position).addScaledVector(a,F.depth)),b.lookAt(x.target),b.updateMatrixWorld(),ce&&se&&nt(e)}function nt(e){let{position:n,axes:r,lens:i}=xe(),a=-1/0;for(let e of E6(se.pose,fe)){let o=Z(X(e,h6(t.group.position)),n);[[r.right,i.width],[r.up,i.height]].forEach(([e,t],n)=>{let s=u6(o,e),c=i6(s)||1;a=J(a,s*c/((C8[n]+c*i.shift[n])*t)-u6(o,r.forward))})}let o=l6(I.time/.7);I.short??=J(0,a),a-=I.short*(1-o);let s=J(.01,c6(...w8,l6((I.time-y)/.8))*o),c=r6(s*Math.log1p(t6(a/s)),F.depth*T8),{behind:l=0}=I;I.behind=c>l?c:c6(l,c,1-t6(-e*3.5)),I.closing=I.behind-c,b.position.addScaledVector(cx(r.forward),-I.behind),b.updateMatrixWorld()}function rt(){let e=v8(b),n=b.clone(),[r,i]=j.fallen?wx.fallen:[wx.left,wx.right],a=j.faceTo(n.position);for(let o=0;o<6;o++){let o=cx(a.eyes).lerp(cx(a.grip.at),.6),s=n.position.clone().sub(o),c=s6(E3(s.z,s.x),r*Y,i*Y),l=s6(E3(s.y,n6(s.x,s.z)),-3*Y,7*Y),u=[new H(a6(c),0,-e6(c)),new H(0,1,0)],d=E6(a.pose,fe).slice(1).map(e=>cx(e).add(t.group.position)),{at:f,tip:p,across:m}=at(a.grip,n);d.push(f,f.clone().addScaledVector(p,P.held));for(let e of[-1,1])d.push(f.clone().addScaledVector(p,P.wings.along*P.held).addScaledVector(m,e*P.wings.out*P.held));let[[h,g],[_,v]]=u.map(e=>{let t=d.map(t=>t.clone().sub(o).dot(e));return[r6(...t),J(...t)]}),y=s6(J((g-h)/2/(.78*e.width),(v-_)/2/(.72*e.height*(1-w3(e.shift[1]))))+.45,wx.near,wx.far);o.addScaledVector(u[0],(h+g)/2).addScaledVector(u[1],(_+v)/2),n.position.set(e6(c)*e6(l),a6(l),a6(c)*e6(l)).multiplyScalar(y).add(o),n.position.y=J(n.position.y,.35),n.position.z=J(n.position.z,x8.back),n.lookAt(o),n.updateMatrixWorld(),a=j.faceTo(n.position),ne={camera:n,target:o,time:0,from:b.position.clone(),aim:x.target.clone()}}}let it=e=>e.hold?{...Cx,...e.hold}:Cx;function at(e,t){let n=t.position.clone().sub(cx(e.at)).normalize(),[r,i]=[0,1].map(e=>new H().setFromMatrixColumn(t.matrixWorld,e)),a=it(e),o=a.lean??P.heldLean,s=r.clone().multiplyScalar(-a6(o)).addScaledVector(i,e6(o)).addScaledVector(n,a.towards).normalize(),c=new H().crossVectors(s,n).normalize(),l=new ue().setFromRotationMatrix(new be().makeBasis(c,s,new H().crossVectors(c,s))),u=s6(3*n.dot(cx(e.lateral)),-1,1);return{turn:l,at:cx(e.at).addScaledVector(cx(e.along),a.ahead).addScaledVector(cx(e.dorsal),a.up).addScaledVector(cx(e.lateral),u*a.near).addScaledVector(s,-a.share*P.held),tip:s,across:c,facing:n}}function ot(e){let t=ne;t.time+=e;let{lift:n}=j.seconds,r=m?Number(t.time>n*.6):l6(t.time/(n+.45)),[i,a]=[t.from,t.camera.position].map(e=>e.clone().sub(t.target)),[o,s]=[i,a].map(e=>n6(e.x,e.z)),c=E3(i.z,i.x),l=E3(a6(E3(a.z,a.x)-c),e6(E3(a.z,a.x)-c)),u=c6(o,s,r);b.position.set(e6(c+l*r)*u,c6(i.y,a.y,r),a6(c+l*r)*u).add(t.target),x.target.lerpVectors(t.aim,t.target,r),b.lookAt(x.target),b.updateMatrixWorld()}function st(e){if(m)return;let{group:n}=N;n.updateMatrixWorld(!0);let r=E6(e,fe).map(e=>cx(e).add(t.group.position));r.push(n.localToWorld(new H(0,P.built,0)));for(let e of r)e.applyMatrix4(b.matrixWorldInverse);let{elements:i}=b.projectionMatrix,a=e=>.012*Math.log1p(t6(e/.012))*l6(ne.time/.3),o=a(E3(i[8]-p5,i[0])-r6(...r.map(e=>E3(e.x,-e.z)))),s=a(J(...r.map(e=>E3(e.y,-e.z)))-E3(i[9]+p5,i[5])),c=b.position.distanceTo(x.target);b.rotateOnWorldAxis(new H(0,1,0),o),b.rotateX(s),x.target.copy(b.position).addScaledVector(b.getWorldDirection(new H),c),b.updateMatrixWorld()}let ct=()=>Object.assign(x,{enabled:me,maxPolarAngle:pe}),lt=()=>I?.landed&&w3(z-re)<.03&&I.steady&&!(I.closing>.1);function ut(e){p?.boneSeat(.2);let t=lx(e.grip.along,e.grip.lateral).clone().invert(),n=b.position.clone().sub(N.group.position),r=e.grip.hold??e5;N.hold=it(e.grip);let i=r6(r.half/w3(n.dot(cx(e.grip.lateral))),r.front/J(1e-6,n.dot(cx(e.grip.along))));N.group.position.addScaledVector(n,i),N.group.scale.multiplyScalar(1-i),R={time:0,at:N.group.position.clone().sub(cx(e.grip.at)).applyQuaternion(t),turn:t.multiply(N.group.quaternion),scale:N.group.scale.x}}function dt(e,t){R.time+=e;let n=lx(t.grip.along,t.grip.lateral);if(R.time<Tx||!R.seat){let{turn:e,at:r,facing:i}=at(t.grip,ne?.camera??b),a=n.clone().invert();Object.assign(R,{seat:a.clone().multiply(e),corner:r.sub(cx(t.grip.at)).applyQuaternion(a),facing:i})}let r=R.turn.clone().slerp(R.seat,l6(R.time/Ex)),i=l6((R.time-n8.tug)/(n8.again[2]-n8.tug)),a=R.at.clone().lerp(R.corner,i);N.group.quaternion.copy(n).multiply(r),m||N.group.quaternion.premultiply(new ue().setFromAxisAngle(R.facing,n5.turn*a6(R.time*n5.beats)*t6(-R.time*n5.fades))),N.group.position.copy(a.applyQuaternion(n)).add(cx(t.grip.at)),N.group.scale.setScalar(c6(R.scale,P.held/P.built,l6((R.time-.05)/.4)))}if(E.limbs||we()){let[e,t]=[b.position.clone(),x.target.clone()];Te(),ce=!!E.limbs||!we(),!m&&b.position.distanceTo(e)>.05&&(b.position.copy(e),x.target.copy(t),b.lookAt(t),b.updateMatrixWorld(),Te(f5))}return{attention:j,get phase(){return L?L.phase:F?`approach`:`notice`},get contact(){return!!L?.contact},get done(){return oe||!!L?.done},skip(){oe=!0},vanish(e=null){ae??={time:0,watch:e&&h6(e),opacity:N.opacity},L?.contact||j.letGo()},meet({points:e,face:n,direction:i}){for(;!te;){let e=T.update(1/30);E=u(e.pose),te=e.stopped}T&&al(E).spineA>ax.from&&(E=u(T4({...ax,spikeSockets:tl,limbs:r.limbs})));let{width:a,height:o,shift:s}=v8(b);D??={at:t.group.position.clone(),turn:t.group.rotation.y},O={face:cx(h6(n)),greets:!1},A(),j.update(0,null,E);let c=sx(j,{figure:e.map(h6),face:h6(n),direction:h6(i),aspect:a/(o*(1-w3(s[1]))),horns:fe});return t.group.rotation.y=-c.heading,t.group.position.set(c.at[0],t.group.position.y,c.at[1]),j.rest(c.q),ae={time:m5,watch:null,opacity:0},N.opacity=0,ct(),{points:c.outline.map(([e,n,r])=>cx([e,E.outline?n+t.group.position.y:n,r])),get greets(){return O.greets},set greets(e){O.greets=e}}},update(e){if(ee+=e,!te){let t=T.update(e);E=u(t.pose),te=t.stopped,d(t.dx,t.time)}A();let r=ge(),i=ye();!F&&te&&ee>(m?r6(1.4,v):v)&&Se(),F&&!ae&&!L?.locked&&Ee(e,r,i);let o,s=null;O?(t.group.updateMatrixWorld(!0),j.greets=O.greets,o=t.group.worldToLocal((O.greets?b.position:O.face).clone())):ae?o=ae.watch:{target:o,pointed:s}=et(r,i),ne&&!ae&&ot(e);let c=!!L?.locked,l=!!L?.contact,f=j.update(e,o,E);f.close=O?0:.6*l6(ee/.8)+.4*l6((I?.time??0)/y),se=f,t.update(f.pose,a),n.update(f.pose),M.dress(O?{...f,gaze:f.gaze&&h6(t.group.localToWorld(cx(f.gaze)))}:f);let p=C.clientHeight;if(R)dt(e,f),ne&&!ae&&st(f.pose);else if(F&&!ae&&(ve()||L?.locked)){L?.locked&&!c&&(document.body.classList.add(`taken`),ie={from:s,to:o,time:0}),ie&&(ie.time+=e);let t=cx(ie?X(ie.from,Z(ie.to,ie.from),l6(ie.time/(j.seconds.strike*.7))):s??h6(o)),n=t.clone().sub(b.position).dot(b.getWorldDirection(new H));N.face(t,N.lengthAt(n,b,p,i),b,t5),N.opacity=L?.locked?1:l6(I.time/.5)}if(L?.contact&&!l&&(ut(f),rt(),L.eye=ne.camera.position),ae){let t=ae.time;ae.time+=e,N.opacity=ae.opacity*(1-l6((ae.time-m5*.5)/(m5*.5))),t<m5&&ae.time>=m5&&(ae.watch&&!O&&j.letGo(),ct())}return f},dispose(){document.body.classList.remove(`taken`),C.style.cursor=he,N.dispose(),f||w.dispose(),D&&(t.group.position.copy(D.at),t.group.rotation.y=D.turn),ct()}}}var{abs:_5,cos:v5,max:y5,min:b5,sin:x5,sqrt:S5,PI:C5}=Math,w5=(e,t,n=0)=>S5(e*e+t*t+n*n),T5=(e,t,n)=>e<t?t:e>n?n:e,E5=(e,t,n)=>e+(t-e)*n,e7=e=>e*e*(3-2*e);function Q(e,t,n){let r=n-_5(e-t);return(e<t?e:t)-(r>0?r*r/(4*n):0)}function t7(e,t,n){let r=n-_5(e+t);return(e>-t?e:-t)+(r>0?r*r/(4*n):0)}function n7(e,t,n,r,i,a,o,s,c){let l=(e-r)/o,u=(t-i)/s,d=(n-a)/c,f=S5(l*l+u*u+d*d),p=S5(l*l/(o*o)+u*u/(s*s)+d*d/(c*c));return p<1e-6?-b5(o,s,c):f*(f-1)/p}function $(e,t,n,r,i,a,o,s,c,l,u){let d=o-r,f=s-i,p=c-a,m=((e-r)*d+(t-i)*f+(n-a)*p)/(d*d+f*f+p*p);m=m<0?0:m>1?1:m;let h=e-r-d*m,g=t-i-f*m,_=n-a-p*m;return S5(h*h+g*g+_*_)-(l+(u-l)*m)}function r7(e,t,n,r,i,a,o,s,c,l,u,d=1.9){return $(e,t,n*d,r,i,a*d,o,s,c*d,l,u)*.72}function i7(e,t,n,r,i,a,o,s,c,l){let u=_5(e-r)-o+l,d=_5(t-i)-s+l,f=_5(n-a)-c+l,p=y5(u,0),m=y5(d,0),h=y5(f,0);return S5(p*p+m*m+h*h)+b5(y5(u,d,f),0)-l}function a7(e){let t=e[0][0],n=e.at(-1)[0],r=new Float64Array(162),i=e.map((t,n)=>{if(n===0||n===e.length-1)return 0;let r=(t[1]-e[n-1][1])/(t[0]-e[n-1][0]),i=(e[n+1][1]-t[1])/(e[n+1][0]-t[0]);return r*i<=0?0:2*r*i/(r+i)});for(let a=0,o=0;a<=160;a++){let s=t+(n-t)*a/160;for(;o<e.length-2&&s>e[o+1][0];)o++;let[c,l]=e[o],[u,d]=e[o+1],f=u-c,p=(s-c)/f;r[a]=l*(1+2*p)*(1-p)**2+i[o]*f*p*(1-p)**2+d*p*p*(3-2*p)+i[o+1]*f*p*p*(p-1)}r[161]=r[160];let a=160/(n-t);return e=>{let n=T5((e-t)*a,0,160),i=n|0;return r[i]+(r[i+1]-r[i])*(n-i)}}var o7=(e,t,n,r)=>x5(e*r+1.3)*x5(t*r*.7+.4)*x5(n*r*1.1+2.1);function s7(e,t,n,r,i,a,o){let s=.5+.5*x5(t*21+2*x5(n*9+r*13))*x5(n*15+1.7+2*x5(r*17-t*11)),c=E5(.12,1,i**1.35)*E5(.8,1.12,s)*(1+.85*a),l=E5(.93,1.06,s)+.05*a;e.color.push(c*l*o[0],c*o[1],c*(2-l)*E5(.86,1,i)*o[2])}var c7=[1,1,1],l7=[1.75,1.5,1.15],u7=[1.12,1.02,.9],d7=()=>({position:[],normal:[],color:[],index:[]});function f7(e){let t=new St;for(let n of[`position`,`normal`,`color`])t.setAttribute(n,new dt(new Float32Array(e[n]),3));let n=e.position.length/3>65535?Uint32Array:Uint16Array;return t.setIndex(new dt(new n(e.index),1)),t}function p7(e,t,n){let r=typeof n==`function`?n:()=>n,i=[e];for(;i.at(-1)<t;)i.push(i.at(-1)+r(i.at(-1)));return i}var m7=Uint8Array.of(0,1,2,3,4,5,6,7,0,2,1,3,4,6,5,7,0,4,1,5,2,6,3,7),h7=4;function g7(e,{x:t,y:n,z:r,reach:i=1,tone:a=c7}){let o=t.length,s=n.length,c=r.length+1,l=o*s,u=new Float32Array(l*c),d=e=>e.reduce((t,n,r)=>r?y5(t,n-e[r-1]):0,0),f=y5(d(t),d(n),d(r));for(let i=0;i<r.length;i+=h7){let a=b5(i+h7,r.length)-1;for(let c=0;c<s;c+=h7){let d=b5(c+h7,s)-1;for(let s=0;s<o;s+=h7){let p=b5(s+h7,o)-1,m=e((t[s]+t[p])/2,(n[c]+n[d])/2,(r[i]+r[a])/2),h=w5(t[p]-t[s],n[d]-n[c],r[a]-r[i])/2+f,g=_5(m)>h*1.2;for(let f=i;f<=a;f++)for(let i=c;i<=d;i++)for(let a=s,c=s+o*i+l*(f+1);a<=p;a++,c++)u[c]=g?m:e(t[a],n[i],r[f])}}}u.copyWithin(0,l,l*2);let p=e=>{let t=e[0],n=256/(e.at(-1)-t),r=new Uint16Array(257);for(let i=0,a=0;i<=256;i++){for(;a<e.length-2&&t+i/n>=e[a+1];)a++;r[i]=a}return i=>{let a=r[(i-t)*n|0];return a<e.length-2&&i>e[a+1]&&a++,a}},m=[-r[0],...r],[h,g,_]=[p(t),p(n),p(m)],[v,y,b]=[t,n,m].map(e=>e.at(-1));function x(e,r,i){if(i<0&&(i=-i),e<=t[0]||r<=n[0]||e>=v||r>=y||i>=b)return 1e3;let a=h(e),s=g(r),c=_(i),d=(e-t[a])/(t[a+1]-t[a]),f=(r-n[s])/(n[s+1]-n[s]),p=(i-m[c])/(m[c+1]-m[c]),x=a+o*s+l*c,S=u[x]+(u[x+1]-u[x])*d,C=u[x+o]+(u[x+o+1]-u[x+o])*d,w=u[x+l]+(u[x+l+1]-u[x+l])*d,T=u[x+l+o]+(u[x+l+o+1]-u[x+l+o])*d,E=S+(C-S)*f;return E+(w+(T-w)*f-E)*p}let S=d7(),{position:C,normal:w,index:T}=S,E=e=>m[e],D=[0,1,o,o+1,l,l+1,l+o,l+o+1],O=new Int32Array(l*c).fill(-1),k=[],A=.0016*i,j=0;for(let r=0;r<c-1;r++)for(let c=0;c<s-1;c++)for(let s=0;s<o-1;s++){let d=s+o*c+l*r,f=0;if(u[d]<0&&(f|=1),u[d+1]<0&&(f|=2),u[d+o]<0&&(f|=4),u[d+o+1]<0&&(f|=8),u[d+l]<0&&(f|=16),u[d+l+1]<0&&(f|=32),u[d+l+o]<0&&(f|=64),u[d+l+o+1]<0&&(f|=128),f===0||f===255)continue;let p=0,m=0,h=0,g=0;for(let e=0;e<24;e+=2){let t=m7[e],n=m7[e+1];if((f>>t&1)==(f>>n&1))continue;let r=u[d+D[t]],i=r/(r-u[d+D[n]]);m+=(t&1)+((n&1)-(t&1))*i,h+=(t>>1&1)+((n>>1&1)-(t>>1&1))*i,g+=(t>>2&1)+((n>>2&1)-(t>>2&1))*i,p++}let _=t[s+1]-t[s],v=n[c+1]-n[c],y=E(r+1)-E(r),b=t[s]+_*m/p,T=n[c]+v*h/p,M=r?E(r)+y*g/p:0,N=e(b+A,T-A,M-A),P=e(b-A,T-A,M+A),ee=e(b-A,T+A,M-A),te=e(b+A,T+A,M+A),F=N-P-ee+te,I=ee+te-N-P,L=r?P+te-N-ee:0,R=S5(F*F+I*I+L*L);if(R<A*.4){let e=e=>u[d+D[e]];F=e(1)+e(3)+e(5)+e(7)-e(0)-e(2)-e(4)-e(6),I=e(2)+e(3)+e(6)+e(7)-e(0)-e(1)-e(4)-e(5),L=r?e(4)+e(5)+e(6)+e(7)-e(0)-e(1)-e(2)-e(3):0,(R=S5(F*F+I*I+L*L))||(F=R=1)}F/=R,I/=R,L/=R;let ne=.5*b5(_,v,y),re=T5((N+P+ee+te)/4/(R/(4*A)),-ne,ne);b-=F*re,T-=I*re,M-=L*re;let z=.008*i,ie=.34*(1-T5(x(b+F*z,T+I*z,M+L*z)/z,0,1))+.38*(1-T5(x(b+F*z*2.6,T+I*z*2.6,M+L*z*2.6)/(z*2.6),0,1))+.42*(1-T5(x(b+F*z*6,T+I*z*6,M+L*z*6)/(z*6),0,1)),ae=z*1.4,oe=T5(x(b-F*ae,T-I*ae,M-L*ae)/ae+1,0,1);C.push(b,T,M),w.push(F,I,L),s7(S,b,T,M,T5(1.04-ie*1.15,0,1),oe,a),O[d]=j,k.push(r?0:-1),j++}let M=(e,t)=>{let n=C[e*3]-C[t*3],r=C[e*3+1]-C[t*3+1],i=C[e*3+2]-C[t*3+2];return n*n+r*r+i*i},N=(e,t,n,r,i)=>{let[a,o,s,c]=M(e,n)>M(t,r)?[t,n,r,e]:[e,t,n,r];i?T.push(a,s,o,a,c,s):T.push(a,o,s,a,s,c)};for(let e=1;e<c-1;e++)for(let t=1;t<s-1;t++)for(let n=1;n<o-1;n++){let r=n+o*t+l*e,i=u[r]<0;i!==u[r+1]<0&&N(O[r-o-l],O[r-l],O[r],O[r-o],!i),i!==u[r+o]<0&&N(O[r-1-l],O[r-1],O[r],O[r-l],!i),i!==u[r+l]<0&&N(O[r-1-o],O[r-o],O[r],O[r-1],!i)}let P=T.length;for(let e=0,t=j;e<j;e++)k[e]===-1?k[e]=e:(k[e]=t++,C.push(C[e*3],C[e*3+1],-C[e*3+2]),w.push(w[e*3],w[e*3+1],-w[e*3+2]),S.color.push(S.color[e*3],S.color[e*3+1],S.color[e*3+2]));for(let e=0;e<P;e+=3)T.push(k[T[e]],k[T[e+2]],k[T[e+1]]);return S}function _7(e,t,n=null,r=1){let i=e.position.length/3,a=[0,0,0],o=[0,0,0];for(let i=0;i<t.position.length;i+=3){for(let n=0;n<3;n++)a[n]=t.position[i+n],o[n]=t.normal[i+n],e.color.push(t.color[i+n]*r);n?.(a,o);let s=w5(o[0],o[1],o[2])||1;e.position.push(a[0],a[1],a[2]),e.normal.push(o[0]/s,o[1]/s,o[2]/s)}for(let n of t.index)e.index.push(i+n);return e}function v7(e,t,n,r){let i=v5(r),a=x5(r),o=e[t]*i-e[n]*a;e[n]=e[t]*a+e[n]*i,e[t]=o}function y7(e,t,{capStart:n=!0,capEnd:r=!0,shadeAt:i=()=>1,tone:a=c7}={}){let o=e.position.length/3,s=t[0].length,c=t.flat(),l=e=>[0,1,2].map(t=>e.reduce((e,n)=>e+n[t],0)/s);n&&c.push(l(t[0])),r&&c.push(l(t.at(-1)));let u=[];for(let e=0;e<t.length-1;e++)for(let t=0;t<s;t++){let[n,r]=[e*s+t,e*s+(t+1)%s];u.push(n,r,r+s,n,r+s,n+s)}let d=(t.length-1)*s;for(let e=0;e<s;e++){let i=(e+1)%s;n&&u.push(t.length*s,i,e),r&&u.push(c.length-1,d+e,d+i)}let f=c.map(()=>[0,0,0]);for(let e=0;e<u.length;e+=3){let[t,n,r]=[c[u[e]],c[u[e+1]],c[u[e+2]]],i=[(n[1]-t[1])*(r[2]-t[2])-(n[2]-t[2])*(r[1]-t[1]),(n[2]-t[2])*(r[0]-t[0])-(n[0]-t[0])*(r[2]-t[2]),(n[0]-t[0])*(r[1]-t[1])-(n[1]-t[1])*(r[0]-t[0])];for(let t=0;t<3;t++)for(let n=0;n<3;n++)f[u[e+t]][n]+=i[n]}c.forEach((n,o)=>{let l=w5(f[o][0],f[o][1],f[o][2])||1;e.position.push(...n),e.normal.push(f[o][0]/l,f[o][1]/l,f[o][2]/l);let u=o<t.length*s?o/s|0:o===c.length-1&&r?t.length-1:0;s7(e,...n,i(u/(t.length-1),o%s),.12,a)});for(let t of u)e.index.push(o+t)}var b7={half:.55,waist:.76};function x7(e,t,n,r,i,a=b7.waist){let o=t/b7.half,s=a+(1-a)*o*o;return t7((S5(e*e/(i*i)+n*n/(r*r))-s)*b5(r,i),b7.half-_5(t),.09)}function S7(e,t,n){n=_5(n);let r=x7(e,t,n,.6,.66,.8);r=Q(r,i7(e,t,n,.74,-.06,0,.26,.3,.22,.1),.12),r=Q(r,$(e*1.5,t,n,.5,0,.45,.42,.14,1.04,.17,.1)/1.25,.1),r=Q(r,$(e,t,n,.92,-.2,.15,1.08,-.68,.17,.11,.07),.08);let i=.08+.36*(e-.9),a=e7(T5((e-1.6)/.8,0,1)),o=i7(e,t-i,n,1.6,0,0,.8,.2+.1*a,.08+.06*a,.07)*.9;return r=Q(r,o,.12),r=b5(r,$(e,t,n,-.7,.5,.2,-1.1,.64,.05,.13,.12)),r=Q(r,$(e,t,n*2,-1.12,.65,0,-1.7,.88,0,.19,.23)*.6,.08),t7(r,w5(e-.76,n)-.11,.03)}var C7={dorsal:[function(e,t,n){n=_5(n);let r=x7(e,t,n,.62,.62);r=Q(r,i7(e,t,n,.78,0,0,.34,.36,.3,.1),.14),r=Q(r,$(e*1.5,t,n,1.42,.02,.2,1.72,.1,.98,.2,.13)/1.25,.14),r=Q(r,$(e,t,n,.98,-.2,.2,1,-.6,.24,.12,.09),.08),r=Q(r,$(e,t,n,1.16,.15,.15,1.12,.62,.2,.12,.09),.08);let i=.1+.12*(e-1),a=e7(T5((e-1.7)/.7,0,1));return r=Q(r,i7(e,t-i,n,1.7,0,0,.7,.29+.05*a,.075+.06*a,.07),.12),t7(r,w5(e-.8,n)-.15,.04)},{x:p7(-.72,2.5,e=>e<1.2?.215:e<2?.42:.18),y:p7(-.82,.82,.22),z:p7(.06,1.15,e=>e<.3?.13:.27)}],cervical:[function(e,t,n){n=_5(n);let r=x7(e,t,n,.7,.6,.72);return r=Q(r,n7(e,t,n,0,-.48,0,.46,.24,.5),.05),r=t7(r,n7(e,t,n,0,.66,0,.44,.24,.48),.05),r=Q(r,i7(e,t,n,.68,0,0,.26,.4,.38,.12),.14),r=Q(r,$(e,t,n,.75,-.2,.36,.86,-.66,.5,.16,.11),.1),r=Q(r,$(e,t,n,.92,.1,.3,1.06,.7,.46,.18,.14),.12),r=Q(r,$(e,t,n,.95,.1,0,1.1,.34,0,.12,.09),.12),r=Q(r,$(e,t,n,.35,-.1,.5,.1,0,.92,.16,.12),.12),r=Q(r,$(e,t,n,.08,-.16,.9,-.1,.66,.86,.13,.1),.08),t7(r,w5(e-.72,n)-.17,.04)},{x:p7(-.78,1.35,.225),y:p7(-.95,1,.24),z:p7(.09,1.2,.19)}],caudal:[S7,{x:p7(-2,2.5,e=>e>1.1&&e<2?.42:.225),y:p7(-.85,1.2,.225),z:p7(.06,1.2,e=>e<.3?.13:.28)}],midTail:[S7,{x:p7(-2,2.5,e=>e>1?.5:.33),y:p7(-.85,1.25,.28),z:p7(.062,1.2,e=>e<.2?.16:.3)}],tailTip:[function(e,t,n){n=_5(n);let r=x7(e,t,n,.6,.62,.72);return r=Q(r,$(e,t,n,.6,-.5,.05,1.15,.45,0,.13,.08),.16),b5(r,$(e,t,n,-.72,.5,0,-1.1,.85,0,.09,.06))},{x:p7(-1.3,1.4,.32),y:p7(-.8,1.2,.37),z:p7(.11,.9,.24)}]},w7=new Map;function T7(e){if(!w7.has(e)){let[t,n]=C7[e];w7.set(e,g7(t,{...n,reach:9}))}return w7.get(e)}var E7={spineA:{kind:`dorsal`,spine:[1,1]},spineB:{kind:`dorsal`,spine:[1,.86]},neck:{kind:`cervical`,spine:[1,1]},tailA:{kind:`caudal`,spine:[1,.86],chevron:[.95,.4],side:[1,.72]},tailB:{kind:`midTail`,spine:[.86,.45],chevron:[.42,.02],side:[.72,.5]},tailC:{kind:`tailTip`,spine:[1,.2],chevron:[1,.1]}},e9=.68,t9=(e,t)=>y5(4,Math.round(e/(t*1.25)));function n9(e,t,n,r){let{kind:i,spine:a,chevron:o=[1,1],side:s=[1,1]}=E7[t],c=t.startsWith(`tail`),l=T7(i),u=t9(n,r),d=n/u;for(let t=0;t<u;t++){let i=(t+.5)/u,f=r*(c?E5(1,e9,i):1),p=d/(b7.half*2*1.06),[m,h,g]=[a,o,s].map(([e,t])=>E5(e,t,i)),_=.035*x5(t*12.9+n*7),v=1+.035*x5(t*7.7+n*3),y=i*n;_7(e,l,(e,t)=>{e[0]>.9?(e[0]=.9+(e[0]-.9)*m*v,t[0]/=m):e[0]<-.62&&(e[0]=-.62+(e[0]+.62)*h,t[0]/=h),(e[2]>.45||e[2]<-.45)&&(e[2]=Math.sign(e[2])*(.45+(_5(e[2])-.45)*g)),e[2]+=_*e[0]*.5;let n=c?1:-1;e[0]*=f*n,e[1]=y+e[1]*p*n,e[2]*=f,t[0]*=n,t[1]*=f/p*n},1+.07*x5(t*5.3+r*90))}}function r9(e,t,n,r){let i=t.startsWith(`tail`)?1:-1,a=e=>i>0?E5(1,e9,e):1;for(let t=0;t<6;t++)for(let o of[-1,1])for(let s of[0,1,2]){let c=T5((t+s*.37)/6,.015,.72),l=b5(c+.31+.05*x5(t*5+s),.985),[u,d]=[1.32+.24*s,1.52+.24*s];y7(e,[0,.3,.7,1].map(e=>{let f=E5(c,l,e),p=r*a(f),m=p*(E5(u,d,s===1?1-e:e)+.05*x5(t*9+s*4+e*5)),h=p*(.15+.035*s+.03*x5(e*7+t)),g=.0058*(1-.6*_5(2*e-1));return[0,1,2].map(e=>{let t=e/3*2*C5;return[i*m+g*v5(t),f*n,o*h+g*x5(t)]})}),{capStart:!1,capEnd:!1,tone:u7,shadeAt:()=>.8})}}var i9=e=>1-.32*e,a9=[0,.04,.08,.13,.19,.29,.42,.56,.7,.83,.94,1],o9=a7([[0,.021],[.05,.013],[.14,.022],[.25,.019],[.5,.021],[.8,.02],[.94,.024],[.98,.019],[1,.009]]),s9=a7([[0,.022],[.05,.014],[.13,.026],[.2,.017],[.5,.012],[.85,.01],[.98,.009],[1,.004]]);function c9(e,t,n,r,i,a){let o=.98*r,s=.45*r,c=new pt([new H(-n*.55,t,n*.45),new H(-n*1.02,t-.004,n*1.05),new H(o*.15,t-.03,s*.84),new H(o*.55,t-.075,s),new H(o*.92,t-.035,s*.12)]),l=new H,u=new H,d=new H,f=new H;y7(e,a9.map(e=>{c.getPoint(e*i,l),c.getTangent(e*i,u),d.set(0,1,0).addScaledVector(u,-u.y).normalize(),f.crossVectors(u,d);let t=[];for(let n=0;n<6;n++){let i=n/6*2*C5*-a,o=o9(e)*(.8+.25*r)*v5(i),s=s9(e)*(.8+.25*r)*x5(i)*(x5(i)*a>0?.75:1);t.push([l.x+d.x*o+f.x*s,l.y+d.y*o+f.y*s,a*(l.z+d.z*o+f.z*s)])}return t}),{shadeAt:e=>E5(.55,.92,e7(T5(e*4,0,1)))})}function l9(e,t,n,r){let i=t9(n,r),a=t===`spineB`;for(let t=a?0:4;t<(a?i-1:i);t++){let o=(t+.5)/i,s=a?i9(o):.2+.8*o,c=a?E5(.84,.95,e7(T5(o/.6,0,1))):E5(.66,.82,(o-.45)/.5);for(let t of[-1,1])c9(e,o*n,r,s,c,t)}}function u9(e){let t=e=>.9*i9(e),[n,r]=[t(.78),.78*e],[i,a]=[t(.42)-.02,.42*e];return g7((e,t,o)=>{o=_5(o);let s=n7(e,t,o,n,r,.075,.026,.16,.062);return(s=Q(s,$(e,t,o,n+.02,r-.08,.08,i,a,.13,.024,.013),.04))+.002*o7(e,t,o,70)},{x:p7(t(1)-.06,t(.36)+.05,.018),y:p7(a-.05,r+.2,.026),z:p7(.007,.17,.016)})}var d9={length:.85,radius:.17},f9=a7([[.2,-.15],[.3,-.153],[.4,-.142],[.5,-.123],[.6,-.107],[.68,-.094],[.74,-.08],[.79,-.058],[.825,-.028],[.845,.01],[.86,.04]]),p9=a7([[.2,.03],[.3,.036],[.4,.046],[.52,.05],[.64,.044],[.69,.04],[.75,.062],[.82,.082],[.86,.084]]),m9=a7([[.2,.076],[.3,.07],[.4,.052],[.5,.042],[.6,.036],[.7,.034],[.78,.036],[.86,.02]]),h9=a7([[.2,.098],[.3,.096],[.4,.085],[.5,.072],[.6,.06],[.68,.05],[.74,.05],[.8,.053],[.86,.03]]),g9=a7([[.2,.06],[.3,.062],[.4,.062],[.5,.056],[.6,.048],[.68,.042],[.74,.049],[.8,.052],[.86,.03]]);function _9(e,t,n){let r=f9(t),i=p9(t),a=T5((e-r)/(i-r),0,1),o=a<.6?E5(m9(t),h9(t),e7(a/.6)):E5(h9(t),g9(t),e7((a-.6)/.4)),s=E5(.03,.01,a),c=_5(e-(r+i)/2)-(i-r)/2+s,l=n-o+s;return(w5(y5(c,0),y5(l,0))+b5(y5(c,l),0)-s)*.88}var v9={x:-.021,y:.707,long:.083,high:.032,tilt:.3},y9={x:-.066,y:.272,rx:.062,ry:.06},b9=[[[.05,.69],[.012,.635],[-.03,.55],[-.085,.43]],[[-.068,.62],[-.1,.47],[-.12,.34]],[[.046,.45],[.012,.415],[-.012,.35]],[[-.035,.4],[-.085,.43]]].flatMap(e=>e.slice(1).flatMap((t,n)=>[...e[n],...t]));for(let e of[.47,.515,.565,.61])b9.push(.017,e,.0171,e+.004);function x9(e,t){let n=1;e+=.0025*x5((e+t)*130);for(let r=0;r<b9.length;r+=4){let i=b9[r+2]-b9[r],a=b9[r+3]-b9[r+1],o=e-b9[r],s=t-b9[r+1],c=T5((o*i+s*a)/(i*i+a*a),0,1),l=(o-i*c)*(o-i*c)+(s-a*c)*(s-a*c);l<n&&(n=l)}return n>24e-5?0:.0024*Math.exp(-n/45e-6)}function S9(e,t,n){let r=t7(_9(e,t,n),t-.285,.02);if(r=y5(r,t-.838),t>.32&&t<.71&&_5(r)<.02&&n>.025&&(r+=x9(e,t)),r=t7(r,n7(e,t,n,.068,.47,0,.05,.23,.036),.012),r=t7(r,n7(e,t,n,-.06,.3,0,.06,.12,.046),.02),t>.57){r=Q(r,n7(e,t,n,.034,.783,0,.05,.064,.061),.03);let i=$(e,t,n,.054,.69,.042,.075,.765,.05,.008,.0115);i=b5(i,$(e,t,n,.075,.765,.05,.088,.816,.029,.0115,.0115)),i=b5(i,$(e,t,n,.088,.816,.029,.094,.841,0,.0115,.0125)),r=Q(r,i,.026),r=t7(r,n7(e,t,n,.105,.748,0,.046,.072,.036),.012);let a=v5(v9.tilt),o=x5(v9.tilt),s=(t-v9.y)*a+(e-v9.x)*o,c=(e-v9.x)*a-(t-v9.y)*o,l=v9.high*(1+.28*T5(s/v9.long,-1,1));r=t7(r,(w5(s/v9.long,c/l)-1)*l*.9,.02)}return t<.48&&(r=t7(r,n7(e,t,n,-.032,.408,.09,.011,.019,.03),.01)),r}function C9(e,t,n){n=_5(n);let r=S9(e,t,n);if(t>.47)return r+.0011*o7(e,t,n,95);r=t7(r,(w5((e-y9.x)/y9.rx,(t-y9.y)/y9.ry)-1)*.058,.012),r=Q(r,i7(e,t,n,-.139,.245,0,.014,.085,.074,.012),.022),r=Q(r,n7(e,t,n,-.072,.105,0,.056,.1,.038),.02),r=Q(r,$(e,t,n,-.142,.2,0,-.128,.045,0,.012,.013),.03),r=Q(r,n7(e,t,n,-.012,.02,0,.028,.028,.03),.03),r=Q(r,$(e,t,n,-.055,.06,0,-.022,.33,0,.014,.008),.02),r=Q(r,$(e*.6,t,n,-.056,.036,.02,-.05,.026,.088,.017,.015),.02),r=Q(r,r7(e,t,n,-.085,.024,.09,-.025,.03,.098,.017,.008),.012),r=Q(r,r7(e,t,n,-.134,.212,.076,-.055,.186,.1,.027,.015),.022),r=Q(r,r7(e,t,n,-.055,.186,.1,.02,.186,.108,.015,.024),.014),r=Q(r,r7(e,t,n,-.133,.205,.08,-.116,.04,.086,.017,.021),.018),r=Q(r,r7(e,t,n,-.11,.042,.085,-.01,.058,.087,.022,.017),.014),r=Q(r,r7(e,t,n,-.01,.058,.087,.078,.078,.087,.017,.022),.012),r=Q(r,$(e,t,n,.081,.079,.074,.081,.079,.102,.0135,.012),.02),r=Q(r,r7(e,t,n,.03,.085,.096,.044,.15,.106,.024,.026),.016);let i=r7(e,t,n,.05,.13,.105,.046,.2,.109,.027,.032);return i=Q(i,r7(e,t,n,.036,.2,.108,.018,.29,.1,.029,.025),.02),i=Q(i,r7(e,t,n,.018,.29,.1,0,.39,.079,.026,.02),.02),r=Q(r,i,.012),(r=Q(r,$(e,t,n,-.113,.335,.08,-.108,.232,.096,.0105,.0065),.008))+.0011*o7(e,t,n,95)}var w9=a7([[0,.088],[.07,.1],[.12,.092],[.2,.076],[.27,.086],[.4,.09],[.6,.088],[.7,.094],[.78,.098]]),T9=a7([[0,.114],[.07,.136],[.15,.158],[.25,.173],[.4,.17],[.55,.157],[.66,.146],[.78,.13]]),E9=a7([[0,.084],[.08,.09],[.2,.084],[.35,.069],[.5,.053],[.65,.034],[.78,.014]]),eS=a7([[0,.011],[.08,.014],[.2,.017],[.5,.0175],[.7,.015],[.78,.012]]),tS=[.1,.08];function nS(e,t,n){n=_5(n);let r=w9(t),i=T9(t),a=eS(t),o=_5(e-(r+i)/2)-(i-r)/2+a*.9,s=n-E9(t)-.006*(1-(e-r)/(i-r)*1.6),c=(w5(y5(o,0),s)-a)*.9;if(c=t7(y5(c,t-.76),t-.012,.014),c=Q(c,$(e,t,n*1.4,.11,.205,.115,.012,.222,.118,.026,.017)*.8,.022),c=t7(c,n7(e,t,n,.086,.08,.088,.018,.022,.03),.008),t<.58)return c+.0011*o7(e,t,n,95);let l=$(e,t,n,.1,.675,.033,.092,.745,.034,.009,.0115);l=b5(l,$(e,t,n,.092,.745,.034,.082,.793,.023,.0115,.011)),l=b5(l,$(e,t,n,.082,.793,.023,.079,.807,0,.011,.011));let u=n7(e,t,n,.107,.742,0,.03,.064,.037);return u=Q(u,$(e,t,n,.133,.64,.01,.117,.74,0,.013,.013),.03),u=t7(u,n7(e,t,n,.083,.735,0,.034,.064,.027),.01),(c=Q(c,Q(u,l,.02),.014))+.0011*o7(e,t,n,95)}function rS(){let e=d7(),t=[[0,.38],[.4,.5],[.78,.42],[1,.14]],n=[[-1,0],[-.4,.12],[.12,.26],[1,0],[0,-.1]];return y7(e,t.map(([e,t])=>n.map(([n,r])=>[e,n*t,r*(1-.6*e)+.12*e*e])).map(e=>e.toReversed()),{capStart:!1,tone:l7,shadeAt:e=>E5(.42,1,e)}),e}function iS(e,t,{from:n,to:r,count:i,height:a,place:o}){let s=(r-n)/i;for(let c=0;c<i;c++){let l=(c+.5)/i,u=E5(n,r,l),d=a*(.68+.32*x5(C5*T5(l*.9+.08,0,1)))*(1+.13*x5(c*4.1+a*300)),f=s*(1.22+.08*x5(c*2.3)),p=1+.16*x5(c*3.7+1);for(let n of[-1,1]){let{x:r,z:i,down:a,splay:c}=o(u);_7(e,t,(e,t)=>{e[0]*=d,e[1]*=f*n,e[2]*=s*.9,t[0]/=d/f,t[1]*=n,v7(e,0,2,c),v7(t,0,2,c),a<0&&(e[0]=-e[0],e[1]=-e[1],t[0]=-t[0],t[1]=-t[1]),e[0]+=r,e[1]+=u,e[2]=n*(e[2]+i),t[2]*=n},p)}}}function aS(e,t){let n=.0097,r=g7(C9,{x:p7(-.172,.112,n),y:p7(-.02,.866,e=>e>.42&&e<.58?.0135:n),z:p7(n/2,.136,n)}),i=g7(nS,{x:p7(-.014,.19,.0112),y:p7(-.012,.85,e=>e>.27&&e<.66?.017:.0112),z:p7(.0052,.118,.0112)}),a=rS();iS(r,a,{from:.3,to:.655,count:22,height:.034,place:e=>({x:p9(e)-.006,z:g9(e)-.016,down:1,splay:.1})}),iS(i,a,{from:.262,to:.655,count:22,height:.03,place:e=>({x:w9(e)+.006,z:E9(e)-.004,down:-1,splay:-.12})}),_7(r,i,(e,t)=>{e[0]-=tS[0],e[1]-=tS[1],v7(e,0,1,-.032),v7(t,0,1,-.032),e[0]+=tS[0],e[1]+=tS[1]});let[o,s]=[t/d9.radius,e/d9.length];return _5(o-1)+_5(s-1)<1e-6?r:_7(d7(),r,(e,t)=>{e[0]*=o,e[1]*=s,e[2]*=o,t[1]*=o/s})}var oS=(e,t,n,r,i,a=1/0)=>p7(e,t,o=>E5(r,n,e7(T5(y5(1-b5(o-e-i,t-o-i)/i,1.6-_5(o-a)/i),0,1))));function sS(e,t,n,{fine:r=.18,coarse:i=.6,zone:a=1.4,x:o=[-1.2,1.2],y:s=[-.2,.2],z:c=1.15,reach:l=1.5,crest:u}={}){return g7(e,{x:p7(o[0]*n,o[1]*n,r*n),y:oS(s[0]*n,t+s[1]*n,r*n,i*n,a*n,u),z:p7(.06*n,c*n,e=>e<.25*n?.12*n:r*n*1.15),reach:l*n/.1})}var cS={length:1,radius:.36};function lS(){let e=a7([[0,.35],[.14,.36],[.5,.25],[.84,.32],[1,.27]]),t=a7([[0,.32],[.14,.31],[.5,.2],[.84,.27],[1,.22]]);return g7((n,r,i)=>{i=_5(i);let a=e(r),o=t(r),s=(w5(n/o,i/a)-1)*o*.9;return s=t7(s,b5(r-.01,.99-r),.16),t7(s,w5(i,r-1.1)-.17,.12)},{x:p7(-.44,.44,.145),y:p7(-.1,1.2,.165),z:p7(.07,.5,.135),reach:6})}function uS(){let e=a7([[0,.24],[.15,.27],[.45,.37],[.7,.34],[.88,.22],[1,.02]]),t=a7([[0,.3],[.2,.27],[.6,.15],[1,.02]]);return g7((n,r,i)=>{i=_5(i);let a=e(r),o=t(r),s=(w5(n<.1?(.1-n)/(o+.1):((n-.1)/.13)**2,i/a)-1)*b5(a,.2)*.8;return s=y5(s,.02-r,r-1),s=t7(s,$(n,r,i,.05,.25,.42,.1,.8,.4,.06,.05),.05),t7(s,n7(n,r,i,-.04,-.12,0,.24,.2,.26),.05)},{x:p7(-.42,.36,.13),y:p7(-.1,1.15,.17),z:p7(.065,.55,.13),reach:6})}var dS={toes:[[.34,.25,.41],[.29,.2,.15,.36],[.24,.17,.13,.11,.35]],fingers:[[.32,.24,.44],[.3,.24,.46],[.32,.26,.42]]};function fS(e,t,n){let r=d7(),i=lS(),a=uS();return dS[e].forEach((e,o)=>{let{spread:s,reach:c}=vc(o,3,t),l=0;e.forEach((t,u)=>{let d=u===e.length-1,f=t*c,p=n*.42*(d?.92:.98-.08*u)/cS.radius,m=l,h=-.1*n*x5(C5*T5((l+f/2)/c,0,1));_7(r,d?a:i,(e,t)=>{e[0]=e[0]*p+h,e[1]=m+e[1]*f*.985,e[2]*=p,t[1]*=p/f,v7(e,1,2,s),v7(t,1,2,s),e[2]+=s*n*1.4},1+.08*x5(o*5+u*3)),l+=f})}),r}function pS(e,{front:t,back:n,thick:r,extra:i,step:a=.026}){let o=a7(t),s=a7(n),c=a7(r),l=[b5(...t.map(e=>e[1]))-.03,y5(...n.map(e=>e[1]))+.03];return g7((t,n,r)=>{r=_5(r);let a=n/e,[l,u]=[o(a),s(a)],d=T5(_5(t-(l+u)/2)/y5((u-l)/2,.001),0,1),f=b5(c(a),(u-l)/2)*(.7+.3*d*d),p=(w5(y5(_5(t-(l+u)/2)-(u-l)/2+f,0),r)-f)*.86;return p=t7(p,b5(n+.012,e+.012-n),.03),i&&(p=i(p,t,n,r)),p+.0016*o7(t,n,r,55)},{x:p7(l[0],l[1],a),y:p7(-.05,e+.05,a*1.25),z:p7(.007,.13,e=>e<.035?.014:.024),reach:1.3})}var mS=[{widths:[.05,.17,.06],build:e=>pS(e,{front:[[0,-.03],[.15,-.085],[.32,-.12],[.5,-.115],[.66,-.075],[.8,-.02],[.92,.012],[1,.03]],back:[[0,.025],[.12,.075],[.26,.1],[.34,.165],[.4,.15],[.46,.085],[.52,.13],[.57,.15],[.63,.07],[.75,.035],[.9,.055],[1,.05]],thick:[[0,.015],[.3,.022],[.46,.036],[.6,.022],[1,.013]],extra:(t,n,r,i)=>{let a=$(n,r,i,.135,.33*e,0,.075,.42*e,0,.034,.03);return a=b5(a,$(n,r,i,.075,.42*e,0,.12,.555*e,0,.03,.03)),Q(t,a,.03)}})},{widths:[.07,.06,.11],build:e=>g7((t,n,r)=>{r=_5(r);let i=$(t,n,r*.8,-.05,.02,0,-.03,e-.08,0,.026,.02);i=b5(i,$(t,n,r*.8,.05,.02,0,.035,e-.08,0,.026,.02)),i=Q(i,$(t,n,r*.8,-.045,e*.62,0,.045,e*.62,0,.018,.018),.03);let a=w5(w5(t,r)-.074,n-e+.055)-.021;return Q(i,a,.03)+.0016*o7(t,n,r,60)},{x:p7(-.115,.125,.023),y:p7(-.04,e+.03,.026),z:p7(.0105,.12,.021),reach:1.2})},{widths:[.08,.03,.055],build:e=>pS(e,{front:[[0,-.085],[.08,-.06],[.17,-.055],[.25,-.075],[.31,-.04],[.5,-.03],[.8,-.032],[.92,-.038],[1,-.022]],back:[[0,.075],[.08,.05],[.2,.018],[.5,.012],[.8,.018],[.93,.036],[1,.04]],thick:[[0,.032],[.15,.022],[.5,.019],[.85,.018],[1,.026]]})},{widths:[.08,.045,.1],build:e=>pS(e,{front:[[0,-.07],[.12,-.05],[.32,-.036],[.6,-.062],[.85,-.092],[1,-.07]],back:[[0,.075],[.12,.06],[.32,.036],[.6,.06],[.85,.092],[1,.07]],thick:[[0,.03],[.25,.02],[.7,.012],[1,.012]],extra:(t,n,r,i)=>{let a=n7(n,r,i,.03,.1*e,0,.018,.026,.1);return t7(Q(t,$(n,r,i,.05,.05,0,.13,-.02,0,.018,.012),.02),a,.01)}})},{widths:[.13,.055,.1],build:e=>pS(e,{front:[[0,-.105],[.06,-.118],[.25,-.072],[.5,-.045],[.68,-.05],[.8,-.098],[.88,-.1],[1,-.075]],back:[[0,.085],[.06,.112],[.25,.07],[.5,.045],[.7,.05],[.85,.075],[.95,.092],[1,.08]],thick:[[0,.01],[.2,.014],[.55,.022],[.85,.026],[1,.036]],extra:(t,n,r,i)=>Q(t,$(n,r,i,-.055,.72*e,0,-.03,.2*e,0,.026,.012),.03)})},{widths:[.1,.1,.05],build:e=>pS(e,{front:[[0,-.085],[.18,-.08],[.34,-.05],[.5,.004],[.66,-.008],[.84,-.05],[1,-.03]],back:[[0,.08],[.14,.066],[.32,.085],[.55,.1],[.8,.085],[1,.02]],thick:[[0,.034],[.3,.022],[1,.013]],extra:(t,n,r,i)=>t7(t,n7(n,r,i,.01,.26*e,0,.018,.02,.2),.01)})}],hS=new Map;function gS(e,t){return hS.has(e)||hS.set(e,f7(t())),hS.get(e)}var _S={femur:function(e,t){let n=a7([[0,.55],[.1,.6],[.22,.5],[.4,.45],[.6,.44],[.78,.5],[.9,.62],[1,.55]]);return sS((r,i,a)=>{a=_5(a);let o=i/e,s=(w5((r- -.16*t*x5(C5*T5(o,0,1)))*.96,a*1.06)-n(o)*t)*.92;return s=t7(s,b5(i-.5*t,e-.5*t-i),.2*t),s=Q(s,n7(r,i,a,.26*t,.56*t,0,.66*t,.6*t,.62*t),.16*t),s=Q(s,n7(r,i,a,-.38*t,.78*t,0,.56*t,.68*t,.48*t),.1*t),s=Q(s,$(r,i,a,-.92*t,.72*t,0,-.62*t,2.3*t,0,.17*t,.12*t),.16*t),s=t7(s,$(r,i,a*.4,-.76*t,.1*t,0,-.72*t,1.25*t,0,.05*t,.03*t),.08*t),s=Q(s,$(r,i,a*1.5,.2*t,.36*e,0,.9*t,.485*e,0,.24*t,.19*t)*.75,.2*t),s=Q(s,$(r,i,a*1.5,.15*t,.52*e,0,.88*t,.485*e,0,.22*t,.19*t)*.75,.12*t),s=Q(s,$(r,i,a*1.5,.35*t,.44*e,0,.8*t,.478*e,0,.3*t,.2*t)*.75,.1*t),s=Q(s,n7(r,i,a,-.05*t,e-.55*t,.44*t,.8*t,.56*t,.42*t),.12*t),s=Q(s,n7(r,i,a,.62*t,e-.62*t,.42*t,.46*t,.5*t,.32*t),.12*t),s=t7(s,$(r,i,a,-.95*t,e-1.3*t,0,-.85*t,e+.1*t,0,.12*t,.24*t),.16*t),(s=t7(s,$(r,i,a,+t,e-1.4*t,0,.75*t,e+.1*t,0,.12*t,.24*t),.12*t))+.02*t*o7(r,i,a,5.5/t)},e,t,{coarse:.75,crest:.475*e})},tibia:function(e,t){let n=a7([[0,.7],[.08,.72],[.22,.52],[.45,.4],[.7,.4],[.86,.52],[1,.62]]),r=a7([[0,1],[.2,.98],[.5,1],[.8,1.12],[1,1.36]]),i=sS((i,a,o)=>{o=_5(o);let s=a/e,c=(w5(i*1.05,o/r(s))-n(s)*t)*.85;return c=t7(c,b5(a-.35*t,e-.45*t-a),.2*t),c=Q(c,n7(i,a,o,.28*t,.42*t,.42*t,.7*t,.42*t,.44*t),.12*t),c=Q(c,$(i,a,o*1.5,-.8*t,.42*t,0,-.3*t,.3*e,0,.3*t,.16*t)*.75,.24*t),c=Q(c,$(i,a,o,.02*t,e-.44*t,0,.02*t,e-.4*t,.5*t,.42*t,.42*t),.1*t),c=t7(c,w5(a-e-.1*t,o)-.2*t,.16*t),(c=t7(c,n7(i,a,o,-.75*t,e-+t,0,.32*t,.5*t,.5*t),.2*t))+.02*t*o7(i,a,o,5/t)},e,t,{fine:.2,coarse:.75}),a=a7([[0,.3],[.06,.34],[.2,.2],[.6,.15],[.9,.17],[1,.24]]);return y7(i,[0,.03,.08,.16,.3,.5,.7,.86,.95,1].map(n=>{let r=a(n)*t*(n===0||n===1?.7:1),i=E5(-.2,-.42,n)*t-.06*t*x5(C5*n),o=E5(.98,.6,n)*t-.08*t*x5(C5*n);return Array.from({length:8},(a,s)=>{let c=s/8*2*C5;return[i+1.3*r*v5(c),E5(.35*t,e-.35*t,n),o-.62*r*x5(c)]})}),{shadeAt:(e,t)=>t>0&&t<4?.4:.95}),i},foot:function(e,t){let n=a7([[0,.42],[.15,.36],[.45,.29],[.75,.32],[.9,.43],[1,.36]]);return sS((r,i,a)=>{a=_5(a);let o=i/e,s=E5(1.5,1,e7(T5(o*1.8,0,1))),c=(w5(r/s,a)-n(o)*t)*.85;c=t7(c,b5(i-.05*t,e-.01*t-i),.3*t);let l=E5(.5,.72,o*o)*t,u=(w5(r/s,a-l)-n(o*1.05)*t*.92)*.85;return u=t7(u,b5(i-.05*t,e*.95-i),.3*t),c=b5(c,u),c=Q(c,n7(r,i,a,0,.2*t,.16*t,.72*t,.22*t,.72*t),.1*t),c=Q(c,$(r,i,a,.02*t,e-.36*t,0,.02*t,e-.36*t,.16*t,.36*t,.36*t),.06*t),t7(c,w5(a,i-e-.06*t)-.12*t,.1*t)+.015*t*o7(r,i,a,5/t)},e,t,{fine:.15,coarse:.6,zone:1,z:1.2,y:[-.1,.1],x:[-.95,.95]})},humerus:function(e,t){let n=a7([[0,.6],[.1,.6],[.3,.46],[.5,.37],[.7,.37],[.88,.52],[1,.55]]);return sS((r,i,a)=>{a=_5(a);let o=i/e,s=(w5((r-.12*t*x5(2*C5*T5(o,0,1)))*1.04,a)-n(o)*t)*.92;return s=t7(s,b5(i-.42*t,e-.5*t-i),.2*t),s=Q(s,n7(r,i,a,.3*t,.5*t,0,.62*t,.52*t,.62*t),.16*t),s=Q(s,$(r,i,a*1.3,-.4*t,.07*e,0,-.86*t,.33*e,0,.26*t,.17*t)*.8,.24*t),s=Q(s,$(r,i,a*1.3,-.3*t,.42*e,0,-.84*t,.33*e,0,.2*t,.17*t)*.8,.16*t),s=Q(s,n7(r,i,a,-.4*t,.25*e,0,.4*t,.16*e,.17*t),.1*t),s=Q(s,n7(r,i,a,0,e-.5*t,.46*t,.6*t,.51*t,.42*t),.12*t),s=t7(s,n7(r,i,a,.72*t,e-+t,0,.36*t,.6*t,.3*t),.16*t),(s=t7(s,n7(r,i,a,-.72*t,e-.9*t,0,.36*t,.6*t,.26*t),.16*t))+.02*t*o7(r,i,a,5/t)},e,t,{fine:.2,coarse:.7,crest:.35*e})},forearm:function(e,t){let n=a7([[0,.5],[.12,.47],[.35,.31],[.65,.25],[.82,.29],[.94,.42],[1,.4]]),r=a7([[0,.42],[.08,.42],[.3,.25],[.6,.23],[.82,.31],[.94,.45],[1,.42]]);return sS((i,a,o)=>{o=_5(o);let s=T5(a/e,0,1),c=.1*t*x5(C5*s),l=(w5(i-E5(.42,.44,s)*t-c,o*.95)-n(s)*t)*.9;l=t7(l,b5(a-.2*t,e-.02*t-a),.42*t),l=Q(l,n7(i,a,o,.56*t,-.05*t,0,.4*t,.62*t,.42*t),.2*t),l=t7(l,w5(i+.1*t,a+.24*t)-.44*t,.12*t);let u=(w5(i+E5(.5,.42,s)*t+c,o*.92)-r(s)*t)*.9;return u=t7(u,b5(a-.2*t,e-.02*t-a),.42*t),b5(l,u)+.018*t*o7(i,a,o,5/t)},e,t,{fine:.19,coarse:.65,y:[-.8,.1],z:.75,x:[-1.15,1.2]})},hand:function(e,t){let n=a7([[0,.3],[.3,.33],[.6,.24],[.86,.33],[1,.32]]);return sS((r,i,a)=>{a=_5(a);let o=i/e,s=t7((w5(r*.9,a)-n(o)*t)*.9,b5(i-.12*e,e-.01*t-i),.24*t),c=E5(.5,.62,o)*t;return s=b5(s,t7((w5(r*.9,a-c)-n(o*1.04)*t*.95)*.9,b5(i-.12*e,e*.96-i),.24*t)),s=Q(s,n7(r,i,a,.02*t,.12*e,.34*t,.52*t,.33*t,.42*t),.06*t),s=Q(s,n7(r,i,a,-.06*t,.27*e,.5*t,.38*t,.3*t,.36*t),.08*t),(s=t7(s,w5(a-.06*t,i-.24*e)-.03*t,.08*t))+.02*t*o7(r,i,a,5/t)},e,t,{fine:.15,coarse:.36,zone:1,z:1.05,y:[-.15,.1],x:[-.8,.8]})}};function vS(e,t,n){if(_S[e])return _S[e](t,n);if(dS[e])return fS(e,t,n);if(e===`skull`)return aS(t,n);let r=d7();return n9(r,e,t,n),(e===`spineA`||e===`spineB`)&&l9(r,e,t,n),e===`spineB`&&_7(r,u9(t)),(e===`spineA`||e===`spineB`||e===`tailA`)&&r9(r,e,t,n),r}function yS({bone:e,length:t,radius:n}){return gS(`${e}|${t}|${n}`,()=>vS(e,t,n))}function bS(e,t){let n=mS.find(e=>e.widths.every((e,n)=>_5(e-t[n])<1e-9)),[r,i,a]=t;return gS(`strut|${e.toFixed(6)}|${t}`,()=>n?n.build(e):pS(e,{front:[[0,-r],[.5,-i],[1,-a]],back:[[0,r],[.5,i],[1,a]],thick:[[0,r*.26],[1,a*.26]]}))}function xS({length:e,radius:t}){return gS(`spike|${e}|${t}`,()=>{let n=d7(),r=[];for(let n=0;n<=34;n++){let i=n/34,a=1-(1-i)*(1-.15*i),o=.5+.5*x5(i*74+1.4*x5(i*9)),s=(1-a**1.35)**.92*(1-.045*o*(1-i)),c=.1*y5(0,1-_5(i-.07)/.07),l=t*(s*.93+c)+.0012,u=-.95*t*a**1.7;r.push(Array.from({length:14},(t,n)=>{let r=n/14*2*C5,o=1-.075*y5(0,1-_5(_5(x5(r))-1)*7)-.02*x5(r*6+1),s=1+.05*y5(0,1-i*6)*x5(r*5+i*40);return[u+l*v5(r)*o*s,a*e-.04,-l*.82*x5(r)*o*s]}))}return y7(n,r,{shadeAt:e=>T5(.5+e*3.2,0,1)*(.74+.26*(.5+.5*x5(e*74+1.4*x5(e*9))))}),n})}var SS=new H(0,0,1);function CS(e,t,n,r=null){let i=new H(...n).sub(new H(...t)).normalize(),a=new H().crossVectors(i,r?new H(...r):SS).normalize(),o=new H().crossVectors(a,i);e.position.set(...t),e.quaternion.setFromRotationMatrix(new be().makeBasis(a,i,o))}var wS={modern:{back:7031340,belly:0xc09a6a,stripe:2759184,stripes:.85,beak:3680283,beakAmount:.92,beakTop:-.012,scales:[[42,.0024],[105,.0014],[260,6e-4]],folds:[.062,.0026],rough:.68,iris:9064214},statue:{back:4936517,belly:7633002,stripe:3093803,stripes:0,beak:3355690,beakAmount:.7,beakTop:-.002,stone:!0,scales:[[13,.011],[34,.0045],[160,7e-4]],folds:[.095,.006],rough:.86,iris:0x9c8a4a},upright:{back:3420207,belly:8679516,stripe:1512470,stripes:.35,beak:2892832,beakAmount:.92,beakTop:-.014,scales:[[40,.003],[110,.0014],[280,5e-4]],folds:[.04,.0025],rough:.55,iris:0xc08a2a}},TS=.42,ES=`
  float front = uGrow * 1.6 - aSkin.z * 0.6;
  float grown = smoothstep(0.0, 1.0, clamp(front, 0.0, 1.0));
  vec3 transformed = mix(aCore, position + aHeap.xyz * heapNow, grown);
`,eC=32,tC=8,nC=8,rC=3.1;function iC(e,t,n,r){let i=new oe(e,t,t,t);return i.format=n,i.minFilter=r,i.magFilter=B,i.wrapS=i.wrapT=i.wrapR=h,i.generateMipmaps=r!==B,i.unpackAlignment=1,i.needsUpdate=!0,i}var aC=(()=>{let e=1854,t=()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/2**32,n=Uint8Array.from({length:eC**3},()=>t()*256),r=Float32Array.from({length:tC**3*3},()=>.14+.72*t()),i=new Uint8Array(64**3*4),a=603.075/rC;for(let e=0,t=0;e<64;e++)for(let n=0;n<64;n++)for(let o=0;o<64;o++,t+=4){let s=(o+.5)/nC,c=(n+.5)/nC,l=(e+.5)/nC,u=.4225,d=0,f=0,p=0;for(let e=0;e<8;e++){let t=Math.round(s)-1+(e&1),n=Math.round(c)-1+(e>>1&1),i=Math.round(l)-1+(e>>2),a=(((i&7)*tC+(n&7))*tC+(t&7))*3,o=t+r[a]-s,m=n+r[a+1]-c,h=i+r[a+2]-l,g=o*o+m*m+h*h;g>=u||(u=g,d=o,f=m,p=h)}i[t]=127.5+d*a,i[t+1]=127.5+f*a,i[t+2]=127.5+p*a,i[t+3]=255*(1-u/.4225)}return{dice:iC(n,eC,k,B),scales:iC(i,64,ge,wt)}})(),oC=`
  vec3 hash3(vec3 p) {
    p = fract(p * vec3(0.1031, 0.1030, 0.0973));
    p += dot(p, p.yxz + 33.33);
    return fract((p.xxy + p.yxx) * p.zyx);
  }
  // Domed scales that meet in creases. Returns the slope of the relief, and its height 0..1.
  vec4 pebbles(vec3 p) {
    vec3 cell = floor(p);
    vec3 local = p - cell;
    vec3 base = step(0.5, local) - 1.0;
    vec3 toward = vec3(0.65, 0.0, 0.0);
    float nearest = 0.4225;
    for (int i = 0; i < 8; i++) {
      vec3 o = base + vec3(float(i & 1), float((i >> 1) & 1), float(i >> 2));
      vec3 d = o + 0.14 + 0.72 * hash3(cell + o) - local;
      float l = dot(d, d);
      if (l < nearest) { nearest = l; toward = d; }
    }
    return vec4(nearest < 0.4225 ? toward * 4.73 : vec3(0.0), 1.0 - nearest / 0.4225);
  }
  // One size of scale: fades out before it gets too small to draw.
  void addScales(vec3 at, float pixel, float perMetre, float height, float amount, inout vec3 slope, out float relief) {
    relief = 0.6;
    float shown = amount * (1.0 - smoothstep(0.22, 0.5, pixel * perMetre));
    if (shown <= 0.0) return;
    vec4 s = pebbles(at * perMetre);
    slope += s.xyz * (height * perMetre * shown);
    relief = mix(0.6, s.w, shown);
  }
`,sC=`
  uniform highp sampler3D uDice;
  uniform highp sampler3D uScales;
  // Soft noise 0..1. The filter of the texture blends the eight corners of a cell.
  float clouds(vec3 p) {
    vec3 cell = floor(p);
    vec3 t = p - cell;
    return textureLod(uDice, (cell + t * t * (3.0 - 2.0 * t) + 0.5) / ${eC}.0, 0.0).r;
  }
  // The block of scales lies askew in the body, so that its repeats never line up on the skin.
  const mat3 ASKEW = mat3(0.71131, 0.40727, -0.57287, -0.24440, 0.90748, 0.34169, 0.65902, -0.10303, 0.74503);
  void addFineScales(vec3 at, float pixel, float perMetre, float height, float amount, inout vec3 slope, out float relief) {
    relief = 0.6;
    float shown = amount * (1.0 - smoothstep(0.22, 0.5, pixel * perMetre));
    if (shown <= 0.0) return;
    vec4 s = textureLod(uScales, ASKEW * at * (perMetre / ${tC}.0), max(0.0, log2(pixel * perMetre * ${nC}.0)));
    slope += ((s.xyz * 2.0 - 1.0) * ASKEW) * (${rC} * height * perMetre * shown);
    relief = mix(0.6, s.w, shown);
  }
`,cC=`
uniform float uBreak; // how far it has given way, 0..1
uniform vec4 uBreakAt; // the joint in the animal at rest, and the radius of the tail there
uniform vec3 uBreakAlong; // towards the tip, at rest
uniform vec3 uBreakOut; // the side that is stretched, at rest
uniform vec3 uBreakTear; // the middle of the tear: that side, and the back with its stiff tendons
varying float vTail;
/** Where a point lies: along the tail, how far on the stretched side (-1..1), and from the middle of the tail. */
vec2 atBreak(vec3 rest, out vec3 r) {
  vec3 from = rest - uBreakAt.xyz;
  float s = dot(from, uBreakAlong);
  r = from - s * uBreakAlong;
  vec3 n = r / max(length(r), 1e-4);
  // Nothing about it is straight.
  float a = dot(n, cross(uBreakAlong, uBreakOut));
  float q = dot(n, uBreakOut);
  return vec2(s / uBreakAt.w + 0.13 * a + 0.16 * a * q - 0.1 * sin(5.0 * a + 1.0), q);
}
`,lC=`
${cC}
uniform vec2 uBreakBones;
attribute float aTail;
vec4 tailWeight; // skinWeight, but with a sharp step from one bone to the next where it is broken
vec3 breakMove;
vec3 breakTilt;
void addRing(float height, float s, float at, float width, inout float size, inout float change) {
  float t = (s - at) / width;
  float ring = height * exp(-t * t);
  size += ring;
  change += ring * -2.0 * t / width;
}
void breakTail() {
  tailWeight = skinWeight;
  breakMove = vec3(0.0);
  breakTilt = vec3(0.0);
  vTail = aTail;
  if (uBreak <= 0.0 || aTail <= 0.0) return;
  vec4 before = vec4(equal(skinIndex, vec4(uBreakBones.x)));
  vec4 after = vec4(equal(skinIndex, vec4(uBreakBones.y)));
  float a = dot(skinWeight, before);
  float b = dot(skinWeight, after);
  if (a > 0.0 && b > 0.0) {
    float k = mix(b / (a + b), smoothstep(0.3, 0.7, b / (a + b)), uBreak);
    tailWeight += before * ((a + b) * (1.0 - k) - a) + after * ((a + b) * k - b);
  }
  vec3 r;
  vec2 at = atBreak(position, r);
  float s = at.x;
  if (abs(s) > 3.0) return;
  float inner = smoothstep(0.35, -0.6, at.y);
  float outer = smoothstep(0.0, 0.8, at.y);
  // The flesh parts at the joint, is pressed out on the inside, and the stump ends in a corner.
  float size = 0.0;
  float change = 0.0;
  addRing(-0.24 - 0.1 * inner, s, 0.0, 0.27, size, change);
  addRing(0.15 * inner, s, -0.52, 0.24, size, change);
  addRing(0.19 * inner, s, 0.5, 0.25, size, change);
  addRing(-0.07 * inner, s, 0.95, 0.15, size, change);
  addRing(0.08 * inner, s, 1.25, 0.2, size, change);
  addRing(-0.06 * inner, s, -0.95, 0.15, size, change);
  addRing(0.17 * outer, s, -0.42, 0.26, size, change);
  size *= uBreak * aTail;
  breakMove = r * size;
  breakTilt = -uBreakAlong * change * uBreak * aTail * length(r) / uBreakAt.w;
}
`,uC=`
  float torn = 0.0;
  if (uBreak > 0.0 && vTail > 0.5) {
    vec3 r;
    vec2 at = atBreak(vRest, r);
    float s = at.x;
    if (abs(s) < 3.0) {
      // Blood under the skin.
      hide *= mix(vec3(1.0), vec3(0.5, 0.3, 0.33), uBreak * exp(-s * s / 1.1) * smoothstep(0.15, 0.75, cloud + 0.35 * patches));
      // Inside: folds, closest and deepest at the joint.
      float inner = uBreak * smoothstep(0.45, -0.3, at.y) * exp(-s * s / 1.1);
      float wave = s * 13.0 + 2.6 * (cloud - 0.5) + 1.6 * (patches - 0.5);
      float valley = 0.5 + 0.5 * cos(wave);
      slope += uBreakAlong * inner * 1.4 * valley * valley * sin(wave);
      hide *= 1.0 - inner * (0.6 * valley * valley * valley + 0.35 * exp(-s * s / 0.03));
      // Outside: the skin has split across the tail.
      vec3 n = r / max(length(r), 1e-4);
      float turn = acos(clamp(dot(n, uBreakTear), -1.0, 1.0)) / (1.6 + 0.6 * (cloud - 0.5)); // 1 where the split ends
      float d = abs(s) - 0.4 * sqrt(max(0.0, 1.0 - turn * turn)) + 0.2 * (patches - 0.5) * smoothstep(1.15, 0.8, turn) + smoothstep(0.9, 1.05, turn);
      torn = uBreak * (1.0 - smoothstep(-0.03, 0.02, d));
      hide = mix(hide, vec3(0.24, 0.07, 0.055), 0.6 * uBreak * (1.0 - smoothstep(0.02, 0.12, d)));
      if (torn > 0.0) {
        vec3 aside = cross(uBreakAlong, uBreakTear);
        float around = turn * 1.6 * sign(dot(r, aside));
        float fibre = clouds(vec3(around * 22.0, s * 2.2, 3.0 + 2.0 * cloud));
        vec3 meat = mix(vec3(0.03, 0.005, 0.005), vec3(0.17, 0.026, 0.02), fibre);
        meat *= mix(1.0, 0.4, smoothstep(-0.1, 0.0, d));
        // The stiff tendons along the back of the tail, snapped.
        float strand = around * 11.0 + 2.0 * (cloud - 0.5);
        float end = 0.03 + 0.2 * clouds(vec3(floor(strand / 6.2832 + 0.5) * 3.7, sign(s), 5.0));
        float rod = smoothstep(0.5, 0.85, cos(strand)) * smoothstep(end - 0.04, end, abs(s));
        meat = mix(meat, vec3(0.36, 0.29, 0.19) * (0.7 + 0.5 * fibre), 0.85 * rod);
        hide = mix(hide, meat, torn);
        slope = mix(slope, aside * 0.5 * (fibre - 0.5) - uBreakAlong * 0.6 * sign(s) * smoothstep(-0.12, 0.0, d), torn);
      }
    }
  }
`,dC=`
#define LAID_OUT
uniform float uHeap;
varying float vPush;
varying vec3 vSettled;
`,fC=e=>e.toFixed(5),pC=({scales:e,stripes:t,stone:n,beakAmount:r,beakTop:i,folds:[a,o]},s=Math.sqrt(e[1][0]*e[2][0]))=>`
  float pixel = sqrt(length(dFdx(vRest)) * length(dFdy(vRest)));
  float ao = vSkin.x;
  float face = vHead.w;
  float up = normalize(vRestNormal).y;
  float cloud = clouds(vRest * 3.1);
  float patches = clouds(vRest * 13.0 + 7.0);

  // Drawn in the skull's own frame, so the face stays sharp:
  // vHead = (along the skull 0..1+, up, sideways, how much this skin belongs to the skull).
  // Horn covers the bill: it rises a little in the middle of its front and runs back to a point along
  // the lips. This is how far inside its edge a point lies, in metres. Nothing about the edge is straight.
  float lipLine = LIP_LINE;
  float horn = -1.0;
  if (face > 0.0 && vHead.x > 0.7) {
    float lip = vHead.y - lipLine;
    float fromBack = 0.8 * (SKULL * (vHead.x - 0.835) - sqrt(lip * lip * (lip > 0.0 ? 0.7 : 1.1) + 0.0001) - 0.018 * smoothstep(0.01, -0.02, lip));
    float fromTop = ${fC(i)} + 0.009 - 0.45 * sqrt(vHead.z * vHead.z + 0.0004) - vHead.y;
    float corner = max(0.0, 1.0 - abs(fromBack - fromTop) / 0.06);
    horn = min(fromBack, fromTop) - 0.015 * corner * corner + 0.012
      + 0.034 * (clouds(ASKEW * vRest * 18.0 + 2.37) - 0.5) + 0.03 * (clouds(ASKEW * vRest * 37.0) - 0.5);
  }
  float inLips = face * smoothstep(MOUTH_FROM - 0.03, MOUTH_FROM + 0.02, vHead.x);
  float open = smoothstep(0.84, 0.94, vHead.x);
  float mouth = inLips * (1.0 - smoothstep(0.002 + 0.008 * open, 0.0075 + 0.008 * open + pixel, abs(vHead.y - lipLine)));
  vec2 toNostril = vec2((vHead.x - NOSTRIL.x) * 0.85 - (vHead.y - NOSTRIL.y) * 0.5, vHead.y - NOSTRIL.y) / NOSTRIL.z;
  float nostril = face * smoothstep(0.02, 0.05, abs(vHead.z)) * (1.0 - smoothstep(0.5, 0.9, length(toNostril)));
  vec2 toEye = vec2((vHead.x - EYE.x) * 0.85, vHead.y - EYE.y) / EYE.z;
  float socket = face * smoothstep(0.03, 0.06, abs(vHead.z)) * (1.0 - smoothstep(0.9, 1.9, length(toEye)));

  float claw = smoothstep(0.35, 0.65, vSkin.y);
  // Towards the horn the scales get smaller and flatter: each size gives way to the next.
  vec3 scaly = 1.0 - max(vec3(claw), face * smoothstep(vec3(-0.12, -0.075, -0.02), vec3(-0.04, -0.004, 0.03), vec3(horn)));
  scaly.z = 0.3 + 0.7 * scaly.z;
  float fringe = face * smoothstep(-0.1, -0.04, horn) * (1.0 - smoothstep(-0.008, 0.022, horn));
  vec3 slope = vec3(0.0);
  vec3 laidSlope = vec3(0.0);
  float large, small, tiny;
  addScales(vRest, pixel, ${fC(e[0][0])}, ${fC(e[0][1])}, scaly.x * (1.0 - 0.85 * face), slope, large);
  addFineScales(vRest + 3.7, pixel, ${fC(e[1][0])}, ${fC(e[1][1])}, scaly.y, slope, small);
  addFineScales(vRest + 9.1, pixel, ${fC(e[2][0])}, ${fC(e[2][1])}, scaly.z, slope, tiny);
  float fine = 0.6;
  addFineScales(vRest + 5.3, pixel, ${fC(s)}, ${fC(.8*e[1][1]*e[1][0]/s)}, fringe, slope, fine);
  ${n?`
  // Where lying down has pulled the skin out of shape, its scales are drawn as they lie.
  float drawn = vPush * smoothstep(0.6, 1.0, uHeap);
  float laidPixel = sqrt(length(dFdx(vSettled)) * length(dFdy(vSettled)));
  if (drawn > 0.01) {
    vec3 again = vec3(0.0);
    vec3 relief;
    addScales(vSettled, laidPixel, ${fC(e[0][0])}, ${fC(e[0][1])}, scaly.x, again, relief.x);
    addFineScales(vSettled + 3.7, laidPixel, ${fC(e[1][0])}, ${fC(e[1][1])}, scaly.y, again, relief.y);
    addFineScales(vSettled + 9.1, laidPixel, ${fC(e[2][0])}, ${fC(e[2][1])}, scaly.z, again, relief.z);
    slope *= 1.0 - drawn;
    laidSlope = again * drawn;
    large = mix(large, relief.x, drawn);
    small = mix(small, relief.y, drawn);
    tiny = mix(tiny, relief.z, drawn);
    patches = mix(patches, clouds(vSettled * 13.0 + 7.0), drawn);
    cloud = mix(cloud, clouds(vSettled * 3.1), drawn);
  }`:``}

  // Wrinkles across the joints and under the throat.
  float throat = smoothstep(-1.1, -0.5, vHead.x) * smoothstep(0.12, -0.12, vHead.x) * smoothstep(0.1, -0.15, vHead.y) * (1.0 - vSkin.w);
  float creased = max(max(0.0, -vSkin.y) * smoothstep(0.35, 0.9, vSkin.w), throat) * smoothstep(0.15, 0.75, patches + 0.35 * cloud);
  float wrinkle = 0.0;
  if (creased > 0.02) {
    vec3 across = throat > 0.02 ? uNeck : vec3(0.0, 1.0, 0.0);
    float s = sin(dot(vRest, across) * ${fC(Math.PI/a)} + 5.2 * cloud + 1.6 * patches);
    wrinkle = exp(-s * s * 14.0) * creased * (1.0 - smoothstep(0.2, 0.5, pixel / ${fC(a)}));
    slope += across * (wrinkle * s * ${fC(28*o*Math.PI/a)});
  }

  vec3 hide = mix(uBelly, uBack, smoothstep(-0.7, 0.3, up + 0.5 * (cloud - 0.5)));
  ${t?`
  float wander = 2.2 * (cloud - 0.5) + 0.8 * (patches - 0.5) + 0.7 * sin(vRest.y * 4.0);
  float wave = sin(vRest.x * 9.5 + wander) * 0.5 + 0.5;
  float reach = smoothstep(-0.45, 0.85, up + 0.7 * (patches - 0.5));
  float band = smoothstep(0.86 - 0.5 * reach, 1.0 - 0.36 * reach, wave) * smoothstep(-0.35, 0.05, up);
  band = max(band, 0.8 * smoothstep(0.85, 0.97, up + 0.2 * (patches - 0.5)));
  hide = mix(hide, uStripe, band * ${fC(t)} * (1.0 - 0.75 * face));`:``}
  ${n?`
  // Rain has washed the paint down the flanks; lichen and bare cement show through.
  // On the head it finds its way between the bumps.
  float strayed = face > 0.0 ? face * (1.7 * (clouds(ASKEW * vRest * 7.0 + 4.0) - 0.5) + 0.7 * (clouds(ASKEW * vRest * 23.0) - 0.5)) : 0.0;
  float streak = clouds(vec3(vRest.x * 11.0 + strayed, vRest.y * 1.3, vRest.z * 11.0));
  hide = mix(hide, uBelly * vec3(1.06, 1.04, 0.98), 0.45 * smoothstep(0.55, 0.85, streak) * smoothstep(0.75, 0.1, abs(up)));
  hide = mix(hide, uStripe, 0.6 * smoothstep(0.5, 0.2, streak) * smoothstep(0.8, 0.2, abs(up)));
  hide = mix(hide, vec3(0.2, 0.2, 0.155), 0.7 * smoothstep(0.72, 0.8, patches) * smoothstep(0.55, 0.75, cloud));`:``}
  hide *= mix(0.8, 1.18, patches) * mix(0.9, 1.1, cloud);
  hide *= mix(LARGE_SHADE, 1.08, smoothstep(0.02, 0.6, large)) * mix(0.74, 1.08, smoothstep(0.0, 0.65, small)) * mix(0.85, 1.05, tiny);
  hide *= 1.0 - 0.32 * wrinkle;
  hide *= 1.0 - fringe * mix(0.28, 0.0, smoothstep(0.0, 0.6, fine));
  // Horn: dark, with faint growth lines. It takes the skin scale by scale, from the creases.
  float beak = face * smoothstep(-0.012, 0.014, horn + 0.03 * (0.55 - 0.5 * (small + fine)));
  float horny = max(beak, claw);
  hide = mix(hide, uHorn, 0.4 * face * smoothstep(-0.065, 0.005, horn) * (1.0 - 0.6 * small));
  float grain = 0.5 + 0.5 * sin(vHead.y * 420.0 + 6.0 * patches);
  hide = mix(hide, uHorn * mix(0.9, 1.12, grain * (1.0 - smoothstep(0.001, 0.003, pixel))), horny * ${fC(r)});
  hide *= 1.0 - 0.3 * socket;
  ${uC}
  hide *= mix(vec3(0.5, 0.42, 0.36), vec3(1.0), smoothstep(0.05, 0.75, ao));
  hide = mix(hide, vec3(0.012, 0.007, 0.006), max(mouth * 0.93, nostril * 0.96));

  // Raw muscle creeps along the bones, then skin closes over it.
  float edge = vSkin.z + 0.22 * (patches - 0.5) + 0.3 * (cloud - 0.5);
  // The last patches close while it grows its last fifth. They all went in the same picture once, and that looked like a cut.
  float raw = 1.0 - smoothstep(0.86, 1.0, edge * (1.0 - step(1.6, vSkin.z)) + CLOSES * smoothstep(0.78, 0.98, uGrow) + 1.6 * step(0.999, uGrow));
  // No flesh yet, or a scrap of it that is still turned over between two bones.
  if (raw > 0.0 && (edge < 0.1 || dot(normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition))), normalize(vNormal)) < 0.12)) discard;
  if (raw > 0.0) {
    vec3 grainAt = mix(vec3(7.0, 90.0, 90.0), vec3(80.0, 9.0, 80.0), vSkin.w);
    float fibre = clouds(vRest * grainAt + 2.0 * cloud);
    vec3 meat = mix(vec3(0.085, 0.012, 0.011), vec3(0.2, 0.05, 0.037), fibre);
    meat = mix(meat, vec3(0.38, 0.25, 0.18), 0.6 * smoothstep(0.62, 0.8, patches) * smoothstep(0.35, 0.7, fibre)); // sinew and fat
    meat = mix(meat, vec3(0.22, 0.006, 0.006), 1.0 - smoothstep(0.1, 0.4, edge));
    // A pale membrane goes before the skin.
    meat = mix(meat, vec3(0.31, 0.135, 0.1), smoothstep(0.7, 0.86, edge) * 0.75);
    hide = mix(hide, meat, raw);
    slope = mix(slope, vec3(0.0), raw);
  }
  diffuseColor.rgb = hide;`,mC=`
  {
    vec3 px = dFdx(vViewPosition);
    vec3 py = dFdy(vViewPosition);
    vec3 r1 = cross(py, normal);
    vec3 r2 = cross(normal, px);
    float det = dot(px, r1);
    vec2 rise = vec2(dot(slope, dFdx(vRest)), dot(slope, dFdy(vRest)));
    // In a folded joint the skin is pressed together, and its pattern would turn into ragged lines.
    float press = max(length(dFdx(vRest)) / length(px), length(dFdy(vRest)) / length(py));
    rise /= 1.0 + 2.0 * max(0.0, press - 1.5) * max(1.0, press);
#ifdef LAID_OUT
    rise += vec2(dot(laidSlope, dFdx(vSettled)), dot(laidSlope, dFdy(vSettled)));
#endif
    normal = normalize(abs(det) * normal + sign(det) * (rise.x * r1 + rise.y * r2));
  }`,hC=W.lights_fragment_begin.replace(`getSpotLightInfo( spotLight, geometryPosition, directLight );`,`$&
    facing = dot(nonPerturbedNormal, directLight.direction);
    #if UNROLLED_LOOP_INDEX >= NUM_SPOT_LIGHT_SHADOWS
      directLight.color *= (1.0 - 0.5 * wrinkle) * (1.0 - 0.85 * under) * saturate(1.5 * facing / max(0.001, dot(normal, directLight.direction)));
    #else
      directLight.color *= mix(0.1, 1.0, smoothstep(-0.05, 0.15, facing));
    #endif`).replace(`IncidentLight directLight;`,`$&
  float facing;
  float under = smoothstep(-0.7, -0.3, vHead.x) * smoothstep(-0.02, -0.1, vHead.y - LIP_LINE) * smoothstep(0.1, -0.5, up);`);function gC(e,t,n,r){let{along:i,up:a,out:o,radius:s}=e,c=new p({color:n.iris,roughness:.35,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:2.5});c.onBeforeCompile=e=>{e.vertexShader=`varying vec3 vBall;
${e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 vBall = normalize(position);`)}`,e.fragmentShader=`varying vec3 vBall;
${e.fragmentShader.replace(`#include <color_fragment>`,`
      vec3 b = normalize(vBall);
      float a = acos(clamp(b.y, -1.0, 1.0));
      float turn = atan(b.x, b.z);
      float pupil = 1.0 - smoothstep(0.98, 1.06, length(vec2(b.x / 0.34, b.z / 0.5)));
      float rays = 0.75 + 0.25 * sin(turn * 37.0 + sin(turn * 11.0) * 2.0);
      vec3 iris = diffuseColor.rgb * rays * mix(1.35, 0.4, smoothstep(0.35, 0.85, a));
      vec3 white = vec3(0.07, 0.035, 0.02);
      diffuseColor.rgb = mix(mix(iris, white, smoothstep(0.84, 0.92, a)), vec3(0.004), pupil);`)}`};let l=new ce,u=new H(0,1,0),d=yC(e,t,r);for(let e of[-1,1]){let n=new ce;n.position.set(-a,i*t.length,e*(o-s*_C));let r=new an(new he(s,40,28),c);r.quaternion.setFromUnitVectors(u,new H(.06,.24,e).normalize()),n.add(r,...[`upper`,`lower`].map(t=>new ce().add(d.mesh(e,t)))),l.add(n)}return d.setOpen(0),{group:l,setOpen:d.setOpen}}var _C=.62,vC={around:72,corner:.8,reach:1.95,cover:1.085,melt:.34,shut:-.13,upper:{open:.66,crease:[.62,.17],depth:.075,fold:.05},lower:{open:-.36,crease:[.42,.3],depth:.045,fold:0},rows:[0,0,.018,.045,.08,.12,.16,.2,.24,.28,.32,.36,.4,.45,.5,.56,.63,.71,.8,.9,1]};function yC({along:e,up:t,out:n,radius:r,skin:i},a,{material:o,skeleton:s,bone:c,light:l,delay:u}){let{around:d,corner:f,reach:p,cover:m,melt:h,shut:g,rows:_}=vC,v=d*_.length,[y,b,x,S,C,w]=[3,3,4,4,4,4].map(e=>new dt(new Float32Array(v*2*e),e)),T={position:y,normal:b,aSkin:x,aHead:S,aHeap:C,aCore:y,aHeapNormal:b,aPush:w,aSettled:w,aFacing:w,skinIndex:new dt(new Uint16Array(v*8).map((e,t)=>t%4?0:c),4),skinWeight:new dt(new Float32Array(v*8).map((e,t)=>t%4?0:1),4)},[E,D]=[0,1].map(e=>(a.end[e]-a.start[e])/a.length),O=n-r*_C,k=m*.9,A=(e,t)=>Math.exp(-((e/t)**2)),j=new Float32Array(v*3),M=n=>{for(let e=0;e<d;e++){let t=e/d*Math.PI*2,a=Math.cos(t),o=Math.sin(t),s=o>=0?vC.upper:vC.lower,c=Math.abs(o),y=f*a,b=g*o*o+s.open*n*c**1.6,S=Math.hypot(p*a-y,p*o-b),w=c**.7,T=s.crease[0]+(s.crease[1]-s.crease[0])*n;for(let t=0;t<_.length;t++){let f=y+(p*a-y)*_[t],g=b+(p*o-b)*_[t],E=_[t]*S,D=Math.hypot(f,g),M=D<k?Math.sqrt(m*m-D*D):Math.sqrt(m*m-k*k)*(1-(D-k)*k/(m*m-k*k)),N=(i(f*r,g*r)-O)/r-.025,P=Math.max(0,h-Math.abs(M-N)),ee=Math.max(M,N)+P*P*.25/h,te=w*A(E-T,.07),F=w*A(E-T-.36,.06),I=Math.hypot(f,g,ee),L=I-s.depth*te-.4*s.depth*F+s.fold*n*c*A(E-T-.19,.13)+.02*A(E-.08,.07);L=t===0?.985:t===1?1.02:Math.max(L,1.02);let R=(e+d*t)*3;j[R]=f/I*L*r,j[R+1]=g/I*L*r,j[R+2]=ee/I*L*r;let ne=l*(1-.75*te-.4*F)*(t<2?.4:1);for(let n=e+d*t;n<2*v;n+=v)x.setXYZW(n,ne,+(t<2),u,0),C.setW(n,ne)}}let o=(e,t)=>((e+d)%d+d*Math.min(_.length-1,Math.max(0,t)))*3;for(let n=0;n<_.length;n++)for(let r=0;r<d;r++){let i=o(r-1,n),s=o(r+1,n),c=o(r,n-1),l=o(r,n+1),u=j[s]-j[i],d=j[s+1]-j[i+1],f=j[s+2]-j[i+2],p=j[l]-j[c],m=j[l+1]-j[c+1],h=j[l+2]-j[c+2],g=m*f-h*d,_=h*u-p*f,x=p*d-m*u,C=Math.hypot(g,_,x)||1,w=o(r,n);for(let n=-1;n<2;n+=2){let r=(n<0?0:v)+w/3,i=e*a.length+j[w],o=t+j[w+1],s=n*(O+j[w+2]);y.setXYZ(r,a.start[0]+E*i-D*o,a.start[1]+D*i+E*o,s),b.setXYZ(r,(E*g-D*_)/C,(D*g+E*_)/C,n*x/C),S.setXYZW(r,i/a.length,o,s,1)}}for(let e of[y,b,x,S,C])e.needsUpdate=!0},N=(e,t)=>{let n=[],[r,i]=[e<0?0:v,d/2];for(let a=0;a<_.length-1;a++)for(let o=0;o<i;o++){let s=t===`upper`?o:o+i,[c,l]=[r+s+d*a,r+(s+1)%d+d*a];e<0?n.push(c,l,c+d,l,l+d,c+d):n.push(c,c+d,l,l,c+d,l+d)}let a=new St().setIndex(n);for(let[e,t]of Object.entries(T))a.setAttribute(e,t);let c=new me(a,o);return c.bind(s,new be),c.frustumCulled=!1,c.receiveShadow=!0,c},P=null;return{mesh:N,setOpen(e){e!==P&&(P=e,M(e))}}}function bC(e,t,n){return new Promise((r,i)=>{let a=new Worker(new URL(new URL(`fleshWorker-D0BN6EVM.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),o,s=new Promise(e=>{o=e});n?.addEventListener(`abort`,()=>{a.terminate(),o(null),i(n.reason)}),a.onmessage=({data:e})=>{e.mesh?r({...e.mesh,heap:s}):(a.terminate(),o(e.heap))},a.onerror=e=>{a.terminate(),o(null),i(Error(e.message||`The body could not be built`))},a.postMessage({segments:e.segments,spikes:e.spikes,limbs:e.limbs,stance:e.stance,options:t})})}function xC(e){let t=[[`hipL`,0],[`hipL`,1],[`shoulderL`,0],[`shoulderL`,1]],n=e=>t.map(([t,n])=>wc.at(e,t,n)).map(({start:e,end:t})=>Math.atan2(t[1]-e[1],t[0]-e[0])),r=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e)),i=n(e),a=n(wu(e,[],{tailSnaps:!1})(1)).map((e,t)=>r(i[t],e)),o=a.reduce((e,t)=>e+t*t,0);return e=>{let t=n(e).reduce((e,t,n)=>e+r(i[n],t)*a[n],0)/o;return Math.min(1,Math.max(0,t))**2}}var SC=({start:e,end:t,length:n},r=!1)=>new H(...t).sub(new H(...e)).multiplyScalar((r?-1:1)/n),CC=({start:e,end:t})=>{let n=new j;return CS(n,e,t),n.quaternion};function wC(e,t,n=!1){let r=Math.hypot(...(n?e.start:e.end).map((e,n)=>e-t.start[n])),i=({start:e,end:t,across:n=[0,0,1]})=>n.reduce((n,r,i)=>n+r*(t[i]-e[i]),0),a=Math.abs(i(t)-i(e))/t.length;return Math.min(1,Math.max(r/.085,a/.5))}function TC({segments:e},{position:t},n){return[[`spineA`,`tailA`],[`tailA`,`tailB`]].map(([r,i])=>{let a=[r,i].map(t=>e.findIndex(e=>e.id===t)),[o,s]=a.map(t=>e[t]),c=r===`spineA`,l=SC(o,c).add(SC(s)).normalize(),u=s.start,[d,f]=[0,0];for(let e=0;e<n.length;e++){if(n[e]<.5)continue;let r=u.map((n,r)=>t[e*3+r]-n),i=r[0]*l.x+r[1]*l.y+r[2]*l.z,a=Math.hypot(...r);Math.abs(i)>.05||a>.8||(d+=Math.sqrt(a*a-i*i),f++)}return{bones:a,backwards:c,along:l,at:u,radius:f?d/f:.25,turn:CC(o)}})}var EC=/^(femur|tibia|foot|toes|humerus|forearm|hand|fingers)/,ew=class{#e;#t={value:0};#n={value:0};#r=null;#i=0;#a;#o;#s;#c={uBreak:{value:0},uBreakAt:{value:new ye},uBreakAlong:{value:new H},uBreakOut:{value:new H},uBreakTear:{value:new H},uBreakBones:{value:new Et}};constructor(e,t,n=`modern`){let r=wS[n],i=e.position.length/3,a=new St;a.setAttribute(`position`,new dt(e.position,3)),a.setAttribute(`normal`,new dt(e.normal,3)),a.setAttribute(`aCore`,new dt(e.core,3)),a.setAttribute(`skinIndex`,new dt(e.skinIndex,4)),a.setAttribute(`skinWeight`,new dt(e.skinWeight,4)),a.setIndex(new dt(e.index,1)),a.setAttribute(`aHeap`,new dt(new Float32Array(i*4),4)),a.setAttribute(`aHeapNormal`,new dt(new Float32Array(i*3),3)),this.#o=!!r.stone,this.#o&&(a.setAttribute(`aPush`,new dt(new Float32Array(i*4),4)),a.setAttribute(`aSettled`,new dt(new Float32Array(i*4),4)),a.setAttribute(`aFacing`,new dt(new Float32Array(i*4),4)));let o=t.segments.find(e=>e.id===`spineA`).start[0],c=t.segments.findIndex(e=>e.id===`skull`),{start:l,end:d,length:f}=t.segments[c],[p,m]=[(d[0]-l[0])/f,(d[1]-l[1])/f],h=t.segments.map(e=>Number(EC.test(e.bone))),g=new Float32Array(i*4),_=new Float32Array(i*4),v=t.segments.map(e=>Number(e.bone.startsWith(`tail`))),y=new Float32Array(i),b=0;for(let t=0;t<i;t++){let[n,r,i]=[e.position[t*3],e.position[t*3+1],e.position[t*3+2]],[a,s]=[0,0];for(let n=t*4;n<t*4+4;n++)e.skinIndex[n]===c&&(a+=e.skinWeight[n]),s+=h[e.skinIndex[n]]*e.skinWeight[n],y[t]+=v[e.skinIndex[n]]*e.skinWeight[n];let[u,d]=[n-l[0],r-l[1]];_.set([(u*p+d*m)/f,d*p-u*m,i,Math.min(1,a*1.4)],t*4),g.set([e.ao[t],e.claw[t]-e.fold[t]*(1-e.claw[t]),Math.abs(n-o),s],t*4),b=Math.max(b,Math.abs(n-o))}for(let e=0;e<i;e++)g[e*4+2]/=b;a.setAttribute(`aHead`,new dt(_,4)),a.setAttribute(`aSkin`,new dt(g,4)),a.setAttribute(`aTail`,new dt(y,1)),this.#s=TC(t,e,y);let x=vf(t,n),C=t.segments.find(e=>e.id===`neck`);this.material=new u({color:0xffffff,roughness:r.rough}),this.material.customProgramCacheKey=()=>`flesh ${n}`,this.material.onBeforeCompile=e=>{this.#l(e),Object.assign(e.uniforms,{uBack:{value:new _e(r.back)},uBelly:{value:new _e(r.belly)},uStripe:{value:new _e(r.stripe)},uHorn:{value:new _e(r.beak)},uDice:{value:aC.dice},uScales:{value:aC.scales},uNeck:{value:new H(...C.end).sub(new H(...C.start)).normalize()}});let t=x.lips.map(([e,t])=>[fC(e),fC(t)]),n=t.slice(1).reduce((e,[n,r],i)=>`mix(${e}, ${r}, clamp((vHead.x - ${t[i][0]}) / ${fC(n-t[i][0])}, 0.0, 1.0))`,t[0][1]);e.fragmentShader=`
        #define EYE vec3(${fC(x.along)}, ${fC(x.up)}, ${fC(x.radius)})
        #define NOSTRIL vec3(${fC(x.nostril.along)}, ${fC(x.nostril.up)}, ${fC(x.nostril.radius)})
        #define SKULL ${fC(f)}
        #define CLOSES ${fC(TS)}
        #define LARGE_SHADE ${r.stone?.6:.78}
        #define MOUTH_FROM ${t[0][0]}
        #define LIP_LINE ${n}
        uniform vec3 uBack; uniform vec3 uBelly; uniform vec3 uStripe; uniform vec3 uHorn; uniform vec3 uNeck;
        uniform float uGrow;
        ${r.stone?dC:``}
        ${cC}
        varying vec3 vRest; varying vec3 vRestNormal; varying vec4 vHead; varying vec4 vSkin;
        ${oC}${sC}${e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
${pC(r)}`).replace(`#include <roughnessmap_fragment>`,`
            float roughnessFactor = mix(roughness + 0.12 - 0.2 * large * small, 0.46, horny * ${fC(r.stone?.2:1)});
            roughnessFactor = mix(mix(roughnessFactor, 0.36, raw), 0.52, torn);`).replace(`#include <normal_fragment_maps>`,mC).replace(`#include <lights_fragment_begin>`,hC).replace(`#include <aomap_fragment>`,`
            reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion(ao, material.diffuseContribution);
            reflectedLight.indirectSpecular *= computeSpecularOcclusion(saturate(dot(geometryNormal, geometryViewDir)), ao, material.roughness);
            reflectedLight.directDiffuse *= mix(0.4, 1.0, smoothstep(0.0, 0.6, ao));
            reflectedLight.directSpecular *= smoothstep(0.0, 0.5, ao);`)}`},this.mesh=new me(a,this.material),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.customDepthMaterial=new s({depthPacking:pe}),this.mesh.customDepthMaterial.onBeforeCompile=e=>this.#l(e),this.group=new ce,this.#e=t.segments.map(()=>new gt),this.group.add(this.mesh,...this.#e),this.update(t),this.group.updateMatrixWorld(!0),this.mesh.bind(new S(this.#e)),e.heap?.then(e=>{if(e){for(let[t,n]of[[`aHeap`,e.shift],[`aHeapNormal`,e.slope],[`aPush`,e.push],[`aSettled`,e.settled],[`aFacing`,e.facing]])a.attributes[t]&&n&&(a.attributes[t].array.set(n),a.attributes[t].needsUpdate=!0);this.#r=xC(t),this.#i=performance.now()}});let[w,T]=[0,0];for(let e=0;e<i*4;e+=4){let t=Math.hypot((_[e]-x.along)*f,_[e+1]-x.up)/x.radius;_[e+3]<1||t<1.7||t>2.6||(w+=g[e],T++)}let E=l[0]+p*x.along*f-m*x.up;this.#a=gC(x,t.segments[c],r,{material:this.material,skeleton:this.mesh.skeleton,bone:c,light:T?w/T:1,delay:Math.abs(E-o)/b}),this.#e[c].add(this.#a.group),this.#a.group.visible=!1}#l(e){Object.assign(e.uniforms,{uGrow:this.#t,uHeap:this.#n,...this.#c}),e.vertexShader=`${this.#o?`attribute vec4 aPush;
attribute vec4 aSettled;
attribute vec4 aFacing;
varying float vPush;
varying vec3 vSettled;
`:``}attribute vec3 aCore;
attribute vec4 aHeap;
attribute vec3 aHeapNormal;
uniform float uHeap;
attribute vec4 aSkin;
attribute vec4 aHead;
uniform float uGrow;
varying vec3 vRest;
varying vec4 vHead;
varying vec4 vSkin;
varying vec3 vRestNormal;
${e.vertexShader.replace(`void main() {`,`${lC}
void main() {
 float heapNow = ${this.#o?`mix(uHeap, smoothstep(0.75, 1.0, uHeap), aFacing.w)`:`uHeap`};
 breakTail();`).replace(`#include <skinnormal_vertex>`,`${W.skinnormal_vertex.replaceAll(`skinWeight`,`tailWeight`)}${this.#o?`
 objectNormal = mix(normalize(objectNormal), aFacing.xyz, heapNow * aSettled.w);`:``}`).replace(`#include <skinning_vertex>`,`${W.skinning_vertex.replaceAll(`skinWeight`,`tailWeight`)}${this.#o?`
 transformed += aPush.xyz * heapNow;
 vPush = aPush.w;
 vSettled = aSettled.xyz;`:``}`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
 objectNormal = mix(objectNormal, aHeapNormal, heapNow${this.#o?` * (1.0 - aSettled.w)`:``}) + breakTilt;`).replace(`#include <begin_vertex>`,`${ES}
 transformed += breakMove * grown;
 vRest = position;
 vHead = aHead;
 vRestNormal = normal;
 vSkin = vec4(mix(aSkin.x, aHeap.w, heapNow), aSkin.y, front, aSkin.w);`)}`}set grow(e){this.#t.value=e,this.#a.group.visible=e>.93}set eyes(e){this.#a.setOpen(e)}set xray(e){this.material.transparent=e,this.material.opacity=e?.28:1,this.material.depthWrite=!e,this.material.needsUpdate=!0}update(e){e.segments.forEach((e,t)=>CS(this.#e[t],e.start,e.end,e.across));let t=Math.min(1,(performance.now()-this.#i)/700);this.#n.value=this.#r?this.#r(e)*t*t*(3-2*t):0,this.#u(e)}#u({segments:e}){let{uBreak:t,uBreakAt:n,uBreakAlong:r,uBreakOut:i,uBreakTear:a,uBreakBones:o}=this.#c;t.value=0;for(let s of this.#s){let[c,l]=s.bones.map(t=>e[t]),u=wC(c,l,s.backwards);if(u<.02||u<t.value)continue;let d=SC(c,s.backwards),f=SC(l),p=d.clone().multiplyScalar(f.dot(d)).sub(f);if(p.lengthSq()<1e-4)continue;p.applyQuaternion(CC(c).invert()).applyQuaternion(s.turn),t.value=u,n.value.set(...s.at,s.radius),r.value.copy(s.along),i.value.copy(p.addScaledVector(s.along,-p.dot(s.along)).normalize());let m=new H(s.along.y,-s.along.x,0).multiplyScalar(s.along.x>0?-1:1);a.value.copy(i.value).addScaledVector(m,1.7).normalize(),o.value.set(...s.bones)}}lows(e){this.update(e),this.group.updateMatrixWorld(!0);let{position:t,skinIndex:n,skinWeight:r}=this.mesh.geometry.attributes,i=new H,a={};for(let o=0;o<t.count;o+=5){let t=0;for(let e=1;e<4;e++)r.getComponent(o,e)>r.getComponent(o,t)&&(t=e);let s=e.segments[n.getComponent(o,t)]?.id;s&&(a[s]=Math.min(a[s]??1/0,this.mesh.getVertexPosition(o,i).y))}return a}dispose(){this.group.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.skeleton.dispose(),this.mesh.customDepthMaterial.dispose(),this.material.dispose(),this.#a.group.traverse(e=>{e.geometry?.dispose(),e.skeleton?.dispose(),e.material?.dispose()})}},tw=`
varying vec3 vBone;
float boneHash(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.x + p.y) * p.z);
}
float boneNoise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = p - i;
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(boneHash(i), boneHash(i + vec3(1, 0, 0)), f.x), mix(boneHash(i + vec3(0, 1, 0)), boneHash(i + vec3(1, 1, 0)), f.x), f.y),
    mix(mix(boneHash(i + vec3(0, 0, 1)), boneHash(i + vec3(1, 0, 1)), f.x), mix(boneHash(i + vec3(0, 1, 1)), boneHash(i + vec3(1, 1, 1)), f.x), f.y),
    f.z);
}
// Cracks follow the seams between random cells, so they run straight and branch.
// Returns how near the closest seam is, 1 on the seam itself.
float boneCrack(vec3 p, float width) {
  vec3 base = floor(p - 0.5);
  vec3 a = vec3(9.0);
  vec3 b = vec3(9.0);
  for (int i = 0; i < 8; i++) {
    vec3 cell = base + vec3(i & 1, (i >> 1) & 1, i >> 2);
    vec3 q = fract(cell * vec3(0.1031, 0.1030, 0.0973));
    q += dot(q, q.yxz + 33.33);
    vec3 d = cell + 0.15 + 0.7 * fract((q.xxy + q.yxx) * q.zyx) - p;
    if (dot(d, d) < dot(a, a)) { b = a; a = d; }
    else if (dot(d, d) < dot(b, b)) b = d;
  }
  return 1.0 - smoothstep(0.0, width, dot(0.5 * (a + b), normalize(b - a)));
}
`,nw=`
  // Fine detail fades out before it can shimmer.
  float boneStep = length(fwidth(vBone));
  float boneNear = 1.0 - smoothstep(0.0012, 0.0045, boneStep);
  // Turned off the axes, or the grid of the noise shows as little boxes.
  vec3 p = mat3(0.80, 0.36, -0.48, -0.60, 0.48, -0.64, 0.0, 0.80, 0.60) * vBone;
  vec3 along = vec3(0.8 * vBone.x + 0.6 * vBone.z + 0.16 * vBone.y, vBone.y + 0.4 * (vBone.x - vBone.z), 0.8 * vBone.z - 0.6 * vBone.x - 0.12 * vBone.y);
  float broad = boneNoise(p * 8.0 + 3.0);
  float middle = boneNoise(p.yzx * 37.0);
  float pores = boneNoise(along * vec3(310.0, 170.0, 310.0));
  float pits = smoothstep(0.64, 0.84, boneNoise(p.zxy * 170.0 + 9.0) * 0.8 + pores * 0.2) * boneNear;
  // Drying cracks run along the bone, in broken stretches; finer crazing lies between.
  vec3 bent = vec3(middle, broad, 1.0 - middle) - 0.5;
  float crack = boneCrack(along * vec3(17.0, 4.0, 17.0) + bent * 0.22, 0.012 + 11.0 * boneStep)
    * smoothstep(0.36, 0.6, boneNoise(p * 21.0 + 21.0));
  float craze = boneCrack(along.zyx * vec3(58.0, 34.0, 58.0) + bent * 0.3, 0.035 + 26.0 * boneStep)
    * smoothstep(0.5, 0.72, boneNoise(p.yxz * 15.0 + 60.0)) * boneNear;
  crack = max(crack * mix(0.65, 1.0, boneNear), craze * 0.5);
  // Rust and ochre from the clay, and dark, faintly metallic pyrite.
  float rust = smoothstep(0.54, 0.8, broad * 0.6 + middle * 0.4);
  float ochre = smoothstep(0.6, 0.9, boneNoise(p.zyx * 14.0 + 40.0));
  float pyrite = smoothstep(0.58, 0.82, boneNoise(p.xzy * 19.0 + 11.0));
  diffuseColor.rgb *= mix(0.74, 1.2, middle) * mix(0.78, 1.18, broad) * mix(1.0, mix(0.86, 1.12, pores), boneNear);
  diffuseColor.rgb *= mix(vec3(1.0), vec3(1.3, 0.88, 0.68), rust * 0.45);
  diffuseColor.rgb *= mix(vec3(1.0), vec3(1.42, 1.38, 1.22), ochre * 0.65);
  diffuseColor.rgb *= mix(vec3(1.0), vec3(0.46, 0.48, 0.52), pyrite * 0.7);
  diffuseColor.rgb *= (1.0 - 0.8 * crack) * (1.0 - 0.24 * pits);
  float boneOpen = smoothstep(0.1, 0.75, vColor.g);
  float boneRough = mix(0.2, 0.0, boneOpen) + 0.16 * (middle - 0.5) + 0.2 * crack - 0.14 * pyrite + 0.1 * rust;
  float boneHeight = 0.0008 * middle + 0.00012 * pores * boneNear - 0.0002 * pits - 0.0009 * crack * boneNear;
`,rw=`
  float boneNear = 1.0 - smoothstep(0.0008, 0.004, length(fwidth(vBone)));
  float broad = boneNoise(vBone * 24.0 + 7.0);
  float grain = boneNoise(vBone * vec3(300.0, 26.0, 300.0));
  // Growth lines wander a little and bunch up in places.
  float ring = 0.5 + 0.5 * sin((vBone.y + 0.006 * broad) * 620.0);
  ring = pow(ring, 3.0) * smoothstep(0.25, 0.7, boneNoise(vec3(3.0, vBone.y * 55.0, 1.0))) * boneNear;
  float crack = boneCrack((vBone + 0.01 * broad) * vec3(30.0, 7.0, 30.0) + 5.0, 0.03) * smoothstep(0.45, 0.62, broad);
  diffuseColor.rgb *= mix(0.74, 1.2, broad) * mix(1.0, mix(0.72, 1.2, grain), 0.4 + 0.6 * boneNear);
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.5, 0.42, 0.36), ring * 0.5);
  // The base sat in the wet clay longest.
  diffuseColor.rgb *= mix(vec3(0.5, 0.42, 0.38), vec3(1.0), smoothstep(-0.03, 0.09, vBone.y + 0.03 * (broad - 0.5)));
  diffuseColor.rgb *= 1.0 - 0.7 * crack;
  float boneRough = 0.16 * (broad - 0.5) + 0.2 * crack + 0.1 * ring;
  float boneHeight = 0.00035 * grain * boneNear - 0.0006 * ring - 0.0011 * crack;
`,iw=`
  {
    vec3 sx = dFdx(-vViewPosition);
    vec3 sy = dFdy(-vViewPosition);
    vec3 r1 = cross(sy, normal);
    vec3 r2 = cross(normal, sx);
    float det = dot(sx, r1) * faceDirection;
    vec3 slope = sign(det) * (dFdx(boneHeight) * r1 + dFdy(boneHeight) * r2);
    normal = normalize(abs(det) * normal - slope);
  }
`,aw=class extends u{get surface(){return nw}onBeforeCompile(e){e.vertexShader=`varying vec3 vBone;
${e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 vBone = position;`)}`,e.fragmentShader=tw+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
${this.surface}`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
 roughnessFactor = clamp(roughnessFactor + boneRough, 0.2, 1.0);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
${iw}`)}customProgramCacheKey(){return this.surface}},ow=class extends aw{get surface(){return rw}};function sw(){return new aw({color:6441530,roughness:.5,vertexColors:!0})}function cw(){return new ow({color:0x9a6a3e,roughness:.42,vertexColors:!0})}var lw={torso:[`spineA`,`spineB`],head:[`neck`,`skull`],tail:[`tailA`,`tailB`,`tailC`],leg:[`femur`,`tibia`,`foot`,`toes`],arm:[`humerus`,`forearm`,`hand`,`fingers`],spike:[]},uw=/^(scapula|coracoid)/,dw=new Set([`leg`,`arm`,`spike`]),fw={torso:[`spine`,.2,2.7],tail:[`tailBase`,-3.3,2.5],head:[`neckBase`,3.4,2.6],legA:[`hipL`,-3.6,4.3],legB:[`hipR`,-2.1,4.3],armA:[`shoulderL`,2.2,4.4],armB:[`shoulderR`,3.5,4.4],spikeA:[`thumbL`,1.4,3.1],spikeB:[`thumbR`,.4,4.6]},pw={wide:{round:0,tail:[-2.6,1.9,-28],legA:[-2.1,3.35,-20],legB:[-.95,3.75,-8],spikeA:[-.25,3.95,0],torso:[.45,2.3,4],spikeB:[.3,3.95,0],armA:[.95,3.8,8],armB:[1.85,3.55,18],head:[3.15,2,30]},tall:{round:38,tail:[-1.75,2.6,-62],legA:[-1.55,4.35,-12],legB:[-.4,4.7,-4],spikeA:[-1.1,5.85,0],torso:[.5,2.7,6],spikeB:[.35,6,0],armA:[.85,4.75,6],armB:[1.75,4.45,14],head:[2.35,3,58]}},mw=.035,hw=.8,gw=new ue,_w=Math.PI/180,vw=new H(0,1,0),yw=.15,bw=8012562,xw=.18,Sw=.25,Cw=.35;function ww(e,t=!1){let n=Math.min(1,Math.max(0,e/xw));return t||n===1?1-n*n*(3-2*n):Math.exp(-5*n)*(Math.cos(5.2*n)+5/5.2*Math.sin(5.2*n))*(1-n**4)}var Tw=.35,Ew=.02,eT=(e,t)=>Math.abs(tT(e)[1]-tT(t)[1])>Ew,tT=({segments:e})=>e.find(({id:e})=>e===`spineA`).start;function nT(e,t,n){if(n>=1)return t;let r=(e,t)=>e.map((e,r)=>e+(t[r]-e)*n),i=tT(e).map((e,r)=>(e-tT(t)[r])*(1-n)),a=[],o=(e,t)=>e.every((e,n)=>Math.abs(e-t[n])<1e-6);return t.segments.forEach((n,s)=>{let c=e.segments.find(({id:e})=>e===n.id);if(!c){a.push({...n,start:n.start.map((e,t)=>e+i[t]),end:n.end.map((e,t)=>e+i[t])});return}let l=t.segments.findIndex(({end:e},t)=>t<s&&o(e,n.start)),u=l<0?r(c.start,n.start):a[l].end,d=r(c.end.map((e,t)=>e-c.start[t]),n.end.map((e,t)=>e-n.start[t])),f=Math.hypot(...d);a.push({...n,start:u,end:u.map((e,t)=>e+d[t]/f*n.length)})}),{...t,segments:a}}function rT(e,t){let{x:n,y:r,z:i,w:a}=e,o=Math.atan2(Math.hypot(n,r,i),Math.abs(a));return o<1e-7?new ue:new ue().setFromAxisAngle(new H(n,r,i).multiplyScalar(a<0?-1:1).normalize(),2*o*t)}var iT=e=>/[LR]$/.test(e)?e.at(-1):``,aT=({group:e})=>e.children.map(e=>({at:e.position.clone(),turn:e.quaternion.clone()}));function oT(e){return new Promise(t=>{let n=new Worker(new URL(new URL(`boneWorker-LGFZ7NIt.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),r=({data:e})=>{n.terminate(),e&&function(e){for(let[t,n]of e)hS.has(t)||hS.set(t,f7(n))}(e),t()};n.onmessage=r,n.onerror=r,n.postMessage(e)})}var sT=class{group=new ce;#e=new Map;#t=new Map;#n=null;#r=null;#i=null;arc=null;loom=1;waits={};constructor(e){let t=sw(),n=cw(),r=(e,t,n)=>{let r=new an(e,t);return r.castShadow=!0,r.receiveShadow=!0,n.add(r),r},i=t=>e.segments.find(e=>e.bone===t),a=(e,n)=>r(bS(Math.hypot(...e.end.map((t,n)=>t-e.start[n])),e.widths),t,n);for(let[o,{kind:s}]of Object.entries(gu)){let c=new ce;c.userData.piece=o;let l=new Map(lw[s].map(e=>[e,r(yS(i(e)),t,c)])),u=new Map;if(s===`torso`)for(let t of ol(e))uw.test(t.id)&&u.set(t.id,a(t,c));let d=s===`spike`?r(xS(yc),n,c):null;this.#e.set(o,{id:o,kind:s,group:c,bones:l,struts:u,tip:d,centre:new H}),this.group.add(c)}for(let t of ol(e))uw.test(t.id)||this.#t.set(t.id,a(t,this.group));this.group.position.y=mw,this.#r=e,this.update(e,{});for(let e of this.#e.values())e.floor={position:e.group.position.clone(),turn:e.group.quaternion.clone()},e.arrival=1}arrive(e,t){this.#e.get(e).arrival=t}comeFrom(e){for(let[t,[n,r]]of Object.entries(e)){let[,e,i]=fw[t];this.#e.get(t).floor.position.add({x:n-e,y:0,z:r-i})}}hold(e){let{group:t}=this.#e.get(e);return t.updateMatrix(),Object.assign(t.children.map(e=>({at:e.position.clone().applyMatrix4(t.matrix),turn:t.quaternion.clone().multiply(e.quaternion)})),{size:t.scale.x})}release(e,{held:t=this.hold(e),calm:n=!1,seconds:r=xw,wait:i=0,lift:a=0}={}){this.#e.get(e).falling={held:t,calm:n,seconds:r,lift:a,time:-i}}tick(e){for(let t of this.#e.values())t.falling?.seat&&(t.falling.time+=e,this.#a(t),t.falling.time>=t.falling.seconds&&(t.falling=null));this.#i?.fading&&(this.#i.share-=e/Sw,this.highlight(this.#i.share>0?this.#i.id:null,this.#i.share),this.#i&&(this.#i.fading=!0))}swing(e,t,n,r=!1){let i=this.#e.get(e);i.falling={held:t,calm:r,time:n,seat:aT(i)},this.#a(i),i.falling=null}#a({group:e,falling:t}){let{seat:n,calm:r,time:i,seconds:a=xw,lift:o=0}=t,s=Math.min(1,Math.max(0,i/a)),c=n[0];t.held??=n.map(({at:e,turn:t})=>({at:vw.clone().applyQuaternion(c.turn).multiplyScalar(Cw).add(e),turn:t}));let{held:l}=t,u=ww(s*xw,r),d=1+((l.size??1)-1)*Math.max(0,u),f=l[0].turn.clone().multiply(c.turn.clone().invert()),p=f.clone().invert();e.quaternion.copy(rT(f,u)),e.scale.setScalar(d),e.position.copy(c.at).lerp(l[0].at,u).sub(c.at.clone().multiplyScalar(d).applyQuaternion(e.quaternion)),e.position.y+=o*Math.sin(Math.PI*s),e.children.forEach((e,t)=>{let r=l[t].at.clone().sub(l[0].at).applyQuaternion(p).add(c.at);e.position.copy(n[t].at).lerp(r,u),e.quaternion.copy(rT(p.clone().multiply(l[t].turn).multiply(n[t].turn.clone().invert()),u)).multiply(n[t].turn)}),e.updateMatrixWorld(!0)}update(e,t){this.#n=e,this.group.updateMatrixWorld(!0);let n=Object.fromEntries(Object.entries(t).map(([e,t])=>[t,e])),r=new Map(ol(e).map(e=>[e.id,e]));for(let[e,t]of this.#t)CS(t,r.get(e).start,r.get(e).end,r.get(e).across);for(let t of this.#e.values()){let i=n[t.id],a=i??fw[t.id][0],o=t.kind===`leg`||t.kind===`arm`;[...t.bones].forEach(([t,n],r)=>{let s=o?wc.at(i?e:this.#r,a,r):e.segments.find(e=>e.id===t+iT(a));CS(n,s.start,s.end,s.across)});for(let[e,n]of t.struts)CS(n,r.get(e).start,r.get(e).end,r.get(e).across);if(t.tip){let{at:n,direction:r}=e.spikes.find(e=>e.id===nl[a]);CS(t.tip,n,n.map((e,t)=>e+r[t]))}if(t.group.position.set(0,0,0),t.group.rotation.set(0,0,0),t.group.scale.setScalar(1),t.grab=null,t.falling&&(i?t.falling.seat=aT(t):t.falling=null),t.falling&&this.#a(t),!i)this.#o(t);else if(t.arrival<1){let e=t.arrival*t.arrival*(3-2*t.arrival);t.group.position.copy(t.floor.position).multiplyScalar(1-e),t.group.position.y+=Math.sin(e*Math.PI)*hw,t.group.quaternion.copy(t.floor.turn).slerp(gw,e)}}this.group.updateMatrixWorld(!0)}#o(e){let[t,n]=this.waits[e.id]??fw[e.id].slice(1);if(e.tip&&e.group.scale.setScalar(this.loom),dw.has(e.kind)&&(e.group.rotation.x=-Math.PI/2),this.arc){let{round:r,[e.id]:[i,a,o]}=pw[this.arc],s=r*_w;[t,n]=[i*Math.cos(s)+a*Math.sin(s),a*Math.cos(s)-i*Math.sin(s)],e.group.quaternion.premultiply(new ue().setFromAxisAngle(vw,s+o*_w))}e.group.updateMatrixWorld(!0);let r=new bt().setFromObject(e.group),i=r.getCenter(new H);e.group.position.set(t-i.x,mw-r.min.y,n-i.z),e.centre.set(t,e.group.position.y+i.y,n),e.grab=r.translate(e.group.position).expandByScalar(yw)}grabLoose(e){let t=null,n=new H;for(let{id:r,grab:i}of this.#e.values()){if(!i||!e.intersectBox(i,n))continue;let a=this.arc?e.distanceToPoint(this.#e.get(r).centre):n.distanceTo(e.origin);(!t||a<t.distance)&&(t={id:r,distance:a})}return t?.id??null}get looseBoxes(){return[...this.#e.values()].filter(({grab:e,group:t})=>e&&t.visible).map(({grab:e})=>e)}centreOf(e){return this.#e.get(e).centre}pointOn(e){let t=this.#e.get(e);return t.grab?t.centre:(t.tip??t.group).localToWorld(new H(0,yc.length/2,0))}get spikeShape(){return this.#e.get(`spikeA`).tip.geometry}spikeAt(e,t=null){let[n,r,i]=[new H,new ue,new H];if(!t){let{tip:t}=this.#e.get(e);return t.updateWorldMatrix(!0,!1),t.matrixWorld.decompose(n,r,i),{at:n,turn:r,size:i.x}}let{at:a,direction:o}=this.#n.spikes.find(e=>e.id===nl[t]),s=new j;return CS(s,a,a.map((e,t)=>e+o[t])),{at:s.position.add(this.group.position),turn:s.quaternion,size:1}}jointOf(e){let{group:t,kind:n}=this.#e.get(e),r=fw[e][0];return t.updateWorldMatrix(!0,!1),n===`leg`||n===`arm`?t.localToWorld(new H(...wc.at(this.#r,r).start)):t.localToWorld(this.socketPosition(r).sub(this.group.position))}moveBy(e,t){let n=this.#e.get(e);n.group.position.add(t),n.centre.add(t)}setVisible(e,t){this.#e.get(e).group.visible=t}set bonesVisible(e){for(let t of this.#t.values())t.visible=e;for(let{bones:t,struts:n}of this.#e.values())for(let r of[...t.values(),...n.values()])r.visible=e}highlight(e,t=1){this.#i=e?{id:e,share:t,fading:!1}:null;for(let{id:n,group:r}of this.#e.values())r.traverse(r=>{r.isMesh&&(r.userData.base??=r.material,r.material=r.userData.base,n===e&&(r.userData.lit??=r.userData.base.clone(),r.material=r.userData.lit,r.material.emissive.set(bw).multiplyScalar(t)))})}dim(){this.#i&&(this.#i.fading=!0)}socketPosition(e){let t=e=>this.#n.segments.find(t=>t.id===e).start,n=e=>this.#n.spikes.find(t=>t.id===e).at,r={spine:()=>t(`spineA`),tailBase:()=>t(`tailA`),hipL:()=>wc.at(this.#n,`hipL`).start,hipR:()=>wc.at(this.#n,`hipR`).start,neckBase:()=>t(`neck`),shoulderL:()=>wc.at(this.#n,`shoulderL`).start,shoulderR:()=>wc.at(this.#n,`shoulderR`).start,...Object.fromEntries(tl.map(e=>[e,()=>n(nl[e])]))}[e]();return new H(...r).add(this.group.position)}},cT=1.25,lT=1200,uT=.08,dT=1.28,fT={height:.15,padding:.07,gap:.05,text:.054},pT={title:{size:.088,color:`#f1e6d3`,after:.03},text:{size:.054,color:`#f1e6d3`,after:.03},accent:{size:.05,color:`#e8954a`,after:.03},fact:{size:.046,color:`#f1e6d3`,after:.018},note:{size:.04,color:`#c9b592`,after:.01}},mT=e=>`${Math.round(e*lT)}px Georgia, serif`;function hT(e,t,n){let r=[],i=``;for(let a of e.split(/\s+/)){let e=i?`${i} ${a}`:a;i&&n(e)>t?(r.push(i),i=a):i=e}return i&&r.push(i),r}var gT=class{group=new ce;height=0;#e=[];#t=document.createElement(`canvas`);#n;#r;#i=new re(1,1);#a=new ae({color:0xffffff,transparent:!0,opacity:.22,depthWrite:!1,fog:!1,toneMapped:!1});constructor(){this.#n=new an(this.#i,new ae({fog:!1,toneMapped:!1}));let e=e=>new en(.012,.012,1,10).translate(e*cT*.42,.5,-.02);this.#r=new an(bf([e(-1),e(1)]),new u({color:7167045,roughness:.6})),this.group.add(this.#n,this.#r)}setContent({lines:e,buttons:t=[]}){let n=this.#t.getContext(`2d`),r=e=>t=>(n.font=mT(e),n.measureText(t).width/lT),i=uT,a=[];for(let{style:t,text:n}of e){let{size:e,color:o,after:s}=pT[t];for(let t of hT(n,cT-2*uT,r(e)))a.push({text:t,size:e,color:o,y:i+e}),i+=e*dT;i+=s}for(let{glow:e}of this.#e)e.removeFromParent();let o=uT,s=i+.02;this.#e=t.map(e=>{let t=r(fT.text)(e.label)+2*fT.padding;o>uT&&o+t>1.17&&(o=uT,s+=fT.height+fT.gap);let n={...e,x:o,y:s,width:t};return o+=t+fT.gap,n}),this.height=(t.length?s+fT.height:i)+uT;for(let e of this.#e)e.glow=new an(this.#i,this.#a),e.glow.name=`button:${e.id}`,e.glow.position.set(e.x+e.width/2-cT/2,this.height/2-e.y-fT.height/2,.004),e.glow.scale.set(e.width,fT.height,1),e.glow.visible=!1,this.group.add(e.glow);this.#t.width=cT*lT,this.#t.height=Math.ceil(this.height*lT),n.fillStyle=`#1d1814`,n.fillRect(0,0,this.#t.width,this.#t.height),n.strokeStyle=`#6d5c45`,n.lineWidth=10,n.strokeRect(5,5,this.#t.width-10,this.#t.height-10);for(let e of a)n.font=mT(e.size),n.fillStyle=e.color,n.fillText(e.text,uT*lT,e.y*lT);for(let e of this.#e)n.fillStyle=e.primary?`#d9822b`:`#2a231c`,n.fillRect(e.x*lT,e.y*lT,e.width*lT,fT.height*lT),n.strokeStyle=e.primary?`#d9822b`:`#c9b592`,n.lineWidth=4,n.strokeRect(e.x*lT,e.y*lT,e.width*lT,fT.height*lT),n.font=mT(fT.text),n.fillStyle=e.primary?`#14110e`:`#f1e6d3`,n.fillText(e.label,(e.x+fT.padding)*lT,(e.y+fT.height/2+fT.text*.34)*lT);this.#n.material.map?.dispose();let c=new we(this.#t);c.colorSpace=v,c.anisotropy=8,this.#n.material.map=c,this.#n.material.needsUpdate=!0,this.#n.scale.set(cT,this.height,1)}mount({x:e,y:t,z:n,yaw:r,scale:i=1,hangs:a=!1}){this.group.position.set(e,t,n),this.group.rotation.set(0,r,0),this.group.scale.setScalar(i),this.#r.position.y=a?this.height/2:-t/i,this.#r.scale.y=a?3:t/i}hit(e){let t=e.clone().applyMatrix4(this.group.matrix.clone().invert());if(t.origin.z<=0||t.direction.z>=0)return null;let n=t.at(-t.origin.z/t.direction.z,new H),[r,i]=[n.x+cT/2,this.height/2-n.y];if(r<0||r>cT||i<0||i>this.height)return null;let a=this.#e.find(e=>r>=e.x&&r<=e.x+e.width&&i>=e.y&&i<=e.y+fT.height);return{point:n.applyMatrix4(this.group.matrix),button:a?.id??null}}hover(e){for(let t of this.#e)t.glow.visible=t.id===e}},_T=(function(){let e=typeof document<`u`&&document.createElement(`link`).relList;return e&&e.supports&&e.supports(`modulepreload`)?`modulepreload`:`preload`})(),vT=function(e,t){return new URL(e,t).href},yT={},bT={},xT=function(e){return e.pathname.endsWith(`.css`)},ST=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},CT=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=vT(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=xT(i);return ST(yT,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?bT[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:_T,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete bT[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(bT[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};export{lr as $,T2 as A,yu as B,v3 as C,T4 as D,t3 as E,np as F,wc as G,hu as H,bf as I,tl as J,yc as K,wf as L,lp as M,sp as N,s4 as O,tp as P,il as Q,Tf as R,i5 as S,c4 as T,du as U,gu as V,_c as W,al as X,ol as Y,cl as Z,u8 as _,sT as a,_x as b,eT as c,ew as d,W as et,bC as f,bS as g,xS as h,Tw as i,xv as j,a1 as k,sw as l,CS as m,gT as n,oT as o,yS as p,nl as q,xw as r,nT as s,CT as t,mc as tt,cw as u,g5 as v,l4 as w,h8 as x,m8 as y,wu as z};