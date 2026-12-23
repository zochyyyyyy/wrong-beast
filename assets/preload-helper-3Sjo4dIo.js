import{A as e,An as t,Ar as n,At as r,B as i,C as a,Cr as o,Ct as s,D as c,Dr as l,Dt as u,E as d,Er as f,Et as p,F as m,Fn as h,Fr as g,Gn as _,Hn as v,In as y,Ir as b,It as x,Jn as S,Kn as C,Kt as w,L as T,Lr as E,Lt as D,Mr as O,N as k,Nn as A,Nr as j,Nt as M,O as N,On as P,Or as ee,Ot as te,P as F,Pn as I,Pr as L,Pt as R,Qt as ne,R as z,Rt as B,S as re,St as V,T as ie,Tr as ae,U as oe,Un as se,Ut as ce,V as le,W as ue,Xt as de,Yn as fe,Zn as pe,Zt as me,_ as he,_r as ge,br as H,bt as _e,c as ve,cr as ye,dr as be,dt as xe,f as Se,ft as Ce,g as we,gr as Te,h as Ee,hr as et,i as tt,jr as nt,jt as rt,k as it,kn as at,kr as ot,kt as st,l as ct,lr as U,lt,m as ut,nt as dt,o as W,pr as ft,pt,rr as mt,rt as ht,s as gt,sr as _t,u as vt,ur as yt,ut as bt,v as xt,vr as St,w as Ct,wr as wt,wt as Tt,x as Et,xr as en,xt as tn,yr as nn,yt as G}from"./three.core-BnLH9kSL.js";function rn(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function an(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var K={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},on=class extends wt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new a(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ve(5,5,5),i=new _({name:`CubemapFromEquirect`,uniforms:f(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new tn(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=lt),new Et(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},sn=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Et(1,10,null),this._boxMesh=new tn(new ve(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=dn(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=un(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dn(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=un(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function cn(e,t,n){return new on(e,{minFilter:bt,generateMipmaps:t,type:ue,colorSpace:Ce,depthBuffer:n})}function ln(e,t,n){return new _({name:e,uniforms:t,vertexShader:K.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function un(e){return ln(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function dn(e){return ln(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var fn=256,pn=256,mn=512,hn=class{constructor(e){this._cubeMapGenerator=new sn(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,r=null){let i=t*9-1,a=(i<0?Math.max(i+1,0):2**i)/64,o=Math.min(Math.max(n(6/a),16),fn),s=Math.min(2*o,pn),c=2/s,l=2/o,u=Math.max(Math.sqrt(Math.max(a*a-l*l/3-c*c/6,0)),.25*l);r!==null&&r.width!==o&&(r.dispose(),r=null),r===null&&(r=cn(o,!1,!1),r.texture.minFilter=lt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=gn());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(r,0,this._blurMaterial),r}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,i=Math.min(Math.max(n(r),pn),mn);return this._sourceTarget!==null&&this._sourceTarget.width!==i&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=cn(i,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function gn(){return ln(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var q={common:{diffuse:{value:new he(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new G}},envmap:{envMap:{value:null},envMapRotation:{value:new G},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new G}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new G}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new G},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new G},normalScale:{value:new nn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new G},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new G}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new G}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new G}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new he(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0},uvTransform:{value:new G}},sprite:{diffuse:{value:new he(0xffffff)},opacity:{value:1},center:{value:new nn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}}},_n={basic:{uniforms:L([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:K.meshbasic_vert,fragmentShader:K.meshbasic_frag},lambert:{uniforms:L([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new he(0)},envMapIntensity:{value:1}}]),vertexShader:K.meshlambert_vert,fragmentShader:K.meshlambert_frag},phong:{uniforms:L([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:K.meshphong_vert,fragmentShader:K.meshphong_frag},standard:{uniforms:L([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag},toon:{uniforms:L([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new he(0)}}]),vertexShader:K.meshtoon_vert,fragmentShader:K.meshtoon_frag},matcap:{uniforms:L([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:K.meshmatcap_vert,fragmentShader:K.meshmatcap_frag},points:{uniforms:L([q.points,q.fog]),vertexShader:K.points_vert,fragmentShader:K.points_frag},dashed:{uniforms:L([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:K.linedashed_vert,fragmentShader:K.linedashed_frag},depth:{uniforms:L([q.common,q.displacementmap]),vertexShader:K.depth_vert,fragmentShader:K.depth_frag},normal:{uniforms:L([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:K.meshnormal_vert,fragmentShader:K.meshnormal_frag},sprite:{uniforms:L([q.sprite,q.fog]),vertexShader:K.sprite_vert,fragmentShader:K.sprite_frag},background:{uniforms:{uvTransform:{value:new G},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:K.background_vert,fragmentShader:K.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new G}},vertexShader:K.backgroundCube_vert,fragmentShader:K.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:K.cube_vert,fragmentShader:K.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:K.equirect_vert,fragmentShader:K.equirect_frag},distance:{uniforms:L([q.common,q.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:K.distance_vert,fragmentShader:K.distance_frag},shadow:{uniforms:L([q.lights,q.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:K.shadow_vert,fragmentShader:K.shadow_frag}};_n.physical={uniforms:L([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new G},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new G},clearcoatNormalScale:{value:new nn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new G},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new G},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new G},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new G},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new G},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new G},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new G},transmissionSamplerSize:{value:new nn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new G},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new G},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new G},anisotropyVector:{value:new nn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new G}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag};var vn={r:0,b:0,g:0},yn=new _e,bn=new G;bn.set(-1,0,0,0,1,0,0,0,1);function xn(e,t,n,r,i,a){let o=new he(0),s=i===!0?0:1,c,l,u=null,d=0,p=null,m=new WeakMap,h=null;function g(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?v(e):t.get(n)}return n}function v(t){let n=t.background,r=m.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},m.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;h===null&&(h=new hn(e)),r.renderTarget=h.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function y(t,r){t.getRGB(vn,O(e)),n.buffers.color.setClear(vn.r,vn.g,vn.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,y(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,y(o,s)},render:function(t){let r=!1,i=g(t);i===null?y(o,s):i&&i.isColor&&(y(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=g(n);i&&i.isCubeTexture?(l===void 0&&(l=new tn(new ve(1,1,1),new _({name:`BackgroundCubeMaterial`,uniforms:f(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(yn.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(bn),l.material.toneMapped=xt.getTransfer(i.colorSpace)!==se,(u!==i||d!==i.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new tn(new B(2,2),new _({name:`BackgroundMaterial`,uniforms:f(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=xt.getTransfer(i.colorSpace)!==se,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,p=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),m=new WeakMap,h!==null&&(h.dispose(),h=null)}}}function Sn(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function Cn(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function wn(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(b(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&b(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&b(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Tn(e){let t=this,n=null,r=0,i=!1,a=!1,o=new D,s=new G,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var En=256,er=3,tr=20,nr=256,rr=16,ir=3,ar=new H,or=new he,sr=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sn(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ar}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(or));let h=new Et(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(En,n(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?En:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=cn(e,!1,!1),n=Math.log2(e)-er;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=cn(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=cr(),this._integrationMaterial=lr());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/rr);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ir)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(nr*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ur());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function cr(){return ln(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nr}u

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
	`)}function lr(){return ln(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rr}},`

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
	`)}function ur(){return ln(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${tr}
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
	`)}function dr(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new on(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new sr(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new sr(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function fr(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&E(`WebGLRenderer: `+e+` extension not supported.`),t}}}function pr(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?U:ye)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function mr(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function hr(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:ot(`WebGLInfo: Unknown draw mode:`,r)}}}}function gr(e,t,n){let r=new WeakMap,i=new en;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,f=r.get(o);if(f===void 0||f.count!==u){f!==void 0&&f.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=o.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*u),_=new d(g,m,h,u);_.type=z,_.needsUpdate=!0;let v=p*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}f={count:u,texture:_,size:new nn(m,h)},r.set(o,f);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}}}function _r(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var vr={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function yr(n,r,i,a,o,s){let c=new wt(r,i,{type:n,depthBuffer:o,stencilBuffer:s,samples:a?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,u=null,d=null,f=new vt;f.setAttribute(`position`,new T([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute(`uv`,new T([0,2,0,0,2,0],2));let p=new t({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new tn(f,p),h=new R(-1,1,1,-1,0,1),g=null,_=null,v=!1,y,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){c.setSize(e,t),l!==null&&l.setSize(e,t),u!==null&&u.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(t){x=t,S=x.length>0&&x[0].isRenderPass===!0;let n=c.width,r=c.height;x.length>0&&l===null&&(l=new wt(n,r,{type:ue,depthBuffer:!1,stencilBuffer:!1}),u=new wt(n,r,{type:ue,depthBuffer:!1,stencilBuffer:!1}));let i=o===!0&&x.some(e=>e.needsDepthTexture===!0);i!==(c.depthTexture!==null)&&(i===!0&&d===null&&(d=new e(n,r),s===!0&&(d.format=it,d.type=ft)),c.dispose(),c.depthTexture=i?d:null,c.resolveDepthBuffer=i,c.storeMultisampledDepthBuffer=i);for(let e=0;e<x.length;e++){let t=x[e];t.setSize&&t.setSize(n,r),i&&t.needsDepthTexture===!0&&t.setDepthTexture&&t.setDepthTexture(d)}},this.begin=function(e,t){if(v||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(c.width!==e||c.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(c),y=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=y,v=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=c,i=l;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===l?u:l))}if(g!==e.outputColorSpace||_!==e.toneMapping){g=e.outputColorSpace,_=e.toneMapping,p.defines={},xt.getTransfer(g)===`srgb`&&(p.defines.SRGB_TRANSFER=``);let t=vr[_];t&&(p.defines[t]=``),p.needsUpdate=!0}p.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(m,h),b=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){c.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),d!==null&&d.dispose(),f.dispose(),p.dispose()}}var br=new mt,xr=new e(1,1),Sr=new re(1),Cr=new d,wr=new ie,Tr=new a,Er=[],ei=[],ti=new Float32Array(16),ni=new Float32Array(9),ri=new Float32Array(4);function ii(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Er[i];if(a===void 0&&(a=new Float32Array(i),Er[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ai(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function oi(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function si(e,t){let n=ei[t];n===void 0&&(n=new Int32Array(t),ei[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ci(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function li(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ai(n,t))return;e.uniform2fv(this.addr,t),oi(n,t)}}function ui(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ai(n,t))return;e.uniform3fv(this.addr,t),oi(n,t)}}function di(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ai(n,t))return;e.uniform4fv(this.addr,t),oi(n,t)}}function fi(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ai(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),oi(n,t)}else{if(ai(n,r))return;ri.set(r),e.uniformMatrix2fv(this.addr,!1,ri),oi(n,r)}}function pi(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ai(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),oi(n,t)}else{if(ai(n,r))return;ni.set(r),e.uniformMatrix3fv(this.addr,!1,ni),oi(n,r)}}function mi(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ai(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),oi(n,t)}else{if(ai(n,r))return;ti.set(r),e.uniformMatrix4fv(this.addr,!1,ti),oi(n,r)}}function hi(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function gi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ai(n,t))return;e.uniform2iv(this.addr,t),oi(n,t)}}function _i(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ai(n,t))return;e.uniform3iv(this.addr,t),oi(n,t)}}function vi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ai(n,t))return;e.uniform4iv(this.addr,t),oi(n,t)}}function yi(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function bi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ai(n,t))return;e.uniform2uiv(this.addr,t),oi(n,t)}}function xi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ai(n,t))return;e.uniform3uiv(this.addr,t),oi(n,t)}}function Si(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ai(n,t))return;e.uniform4uiv(this.addr,t),oi(n,t)}}function Ci(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function wi(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?Ci(xr):br,n.setTexture2D(t||a,i)}function Ti(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||wr,i)}function Ei(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?Ci(Sr):Tr,n.setTextureCube(t||a,i)}function ea(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Cr,i)}function ta(e){switch(e){case 5126:return ci;case 35664:return li;case 35665:return ui;case 35666:return di;case 35674:return fi;case 35675:return pi;case 35676:return mi;case 5124:case 35670:return hi;case 35667:case 35671:return gi;case 35668:case 35672:return _i;case 35669:case 35673:return vi;case 5125:return yi;case 36294:return bi;case 36295:return xi;case 36296:return Si;case 35678:case 36198:case 36298:case 36306:case 35682:return wi;case 35679:case 36299:case 36307:return Ti;case 35680:case 36300:case 36308:case 36293:return Ei;case 36289:case 36303:case 36311:case 36292:return ea}}function na(e,t){e.uniform1fv(this.addr,t)}function ra(e,t){let n=ii(t,this.size,2);e.uniform2fv(this.addr,n)}function ia(e,t){let n=ii(t,this.size,3);e.uniform3fv(this.addr,n)}function aa(e,t){let n=ii(t,this.size,4);e.uniform4fv(this.addr,n)}function oa(e,t){let n=ii(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function sa(e,t){let n=ii(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ca(e,t){let n=ii(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function la(e,t){e.uniform1iv(this.addr,t)}function ua(e,t){e.uniform2iv(this.addr,t)}function da(e,t){e.uniform3iv(this.addr,t)}function fa(e,t){e.uniform4iv(this.addr,t)}function pa(e,t){e.uniform1uiv(this.addr,t)}function ma(e,t){e.uniform2uiv(this.addr,t)}function ha(e,t){e.uniform3uiv(this.addr,t)}function ga(e,t){e.uniform4uiv(this.addr,t)}function _a(e,t,n){let r=this.cache,i=t.length,a=si(n,i),o;ai(r,a)||(e.uniform1iv(this.addr,a),oi(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?Ci(xr):br;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function va(e,t,n){let r=this.cache,i=t.length,a=si(n,i);ai(r,a)||(e.uniform1iv(this.addr,a),oi(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||wr,a[e])}function ya(e,t,n){let r=this.cache,i=t.length,a=si(n,i),o;ai(r,a)||(e.uniform1iv(this.addr,a),oi(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?Ci(Sr):Tr;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ba(e,t,n){let r=this.cache,i=t.length,a=si(n,i);ai(r,a)||(e.uniform1iv(this.addr,a),oi(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Cr,a[e])}function xa(e){switch(e){case 5126:return na;case 35664:return ra;case 35665:return ia;case 35666:return aa;case 35674:return oa;case 35675:return sa;case 35676:return ca;case 5124:case 35670:return la;case 35667:case 35671:return ua;case 35668:case 35672:return da;case 35669:case 35673:return fa;case 5125:return pa;case 36294:return ma;case 36295:return ha;case 36296:return ga;case 35678:case 36198:case 36298:case 36306:case 35682:return _a;case 35679:case 36299:case 36307:return va;case 35680:case 36300:case 36308:case 36293:return ya;case 36289:case 36303:case 36311:case 36292:return ba}}var Sa=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ta(t.type)}},Ca=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xa(t.type)}},wa=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Ta=/(\w+)(\])?(\[|\.)?/g;function Ea(e,t){e.seq.push(t),e.map[t.id]=t}function eo(e,t,n){let r=e.name,i=r.length;for(Ta.lastIndex=0;;){let a=Ta.exec(r),o=Ta.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Ea(n,l===void 0?new Sa(s,e,t):new Ca(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new wa(s),Ea(n,e)),n=e}}}var to=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);eo(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function no(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ro=37297,io=0;function ao(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var oo=new G;function so(e){xt._getMatrix(oo,xt.workingColorSpace,e);let t=`mat3( ${oo.elements.map(e=>e.toFixed(4))} )`;switch(xt.getTransfer(e)){case pt:return[t,`LinearTransferOETF`];case se:return[t,`sRGBTransferOETF`];default:return b(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function co(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ao(e.getShaderSource(t),r)}return i}var lo={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},uo=new H;function fo(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function po(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function mo(e){return e!==``}function ho(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function go(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _o=/^[ \t]*#include +<([\w\d./]+)>/gm;function vo(e){return e.replace(_o,yo)}function yo(e,t){let n=K[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return vo(n)}var bo=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xo(e){return e.replace(bo,So)}function So(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Co(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var wo={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},To={302:`ENVMAP_MODE_REFRACTION`},Eo={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function es(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return wo[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:To[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:Eo[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(mo).join(`
`),p=fo(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(mo).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(mo).join(`
`)).length>0&&(g+=`
`)):(h=[Co(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(mo).join(`
`),g=[Co(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:K.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=lo[t];return n===void 0?(b(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,K.colorspace_pars_fragment,function(e,t){let n=so(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(xt.getLuminanceCoefficients(uo),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${uo.x.toFixed(4)}, ${uo.y.toFixed(4)}, ${uo.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(mo).join(`
`)),o=vo(o),o=ho(o,n),o=go(o,n),s=vo(s),s=ho(s,n),s=go(s,n),o=xo(o),s=xo(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,x=no(i,i.VERTEX_SHADER,v),S=no(i,i.FRAGMENT_SHADER,y);i.attachShader(m,x),i.attachShader(m,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,x,S);else{let e=co(i,x,`vertex`),n=co(i,S,`fragment`);ot(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):b(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(x),i.deleteShader(S),w=new to(i,m),T=po(i,m)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(m,ro)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=io++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=S,this}var ts=0,ns=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new rs(e),t.set(e,n)),n}},rs=class{constructor(e){this.id=ts++,this.code=e,this.usedTimes=0}};function is(e,t,n,r,i,a){let o=new ht,s=new ns,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,x=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,S=t.get(i.envMap||y,x),C=f[i.type],w=r.precision;i.precision!==null&&(w=r.getMaxPrecision(i.precision))!==i.precision&&b(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,w,`instead.`);let T=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,E=T===void 0?0:T.length,D=0,O,k,A,j;if(v.morphAttributes.position!==void 0&&(D=1),v.morphAttributes.normal!==void 0&&(D=2),v.morphAttributes.color!==void 0&&(D=3),C){let e=_n[C];O=e.vertexShader,k=e.fragmentShader}else{O=i.vertexShader,k=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),A=e.id,j=t.id}let M=e.getRenderTarget(),N=e.state.buffers.depth.getReversed(),P=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,te=!!i.map,F=!!i.matcap,I=!!S,L=I&&S.isPMREMTexture===!0,R=!!i.aoMap,ne=!!i.lightMap,z=!!i.bumpMap&&i.wireframe===!1,B=!!i.normalMap,re=!!i.displacementMap,V=!!i.emissiveMap,ie=!!i.metalnessMap,ae=!!i.roughnessMap,oe=i.anisotropy>0,se=i.clearcoat>0,ce=i.diffuseRoughness>0,le=i.dispersion>0,ue=i.retroreflectivity>0,de=i.iridescence>0,fe=i.sheen>0,pe=i.transmission>0,me=oe&&!!i.anisotropyMap,he=se&&!!i.clearcoatMap,ge=se&&!!i.clearcoatNormalMap,H=se&&!!i.clearcoatRoughnessMap,_e=ce&&!!i.diffuseRoughnessMap,ve=de&&!!i.iridescenceMap,ye=de&&!!i.iridescenceThicknessMap,be=fe&&!!i.sheenColorMap,xe=fe&&!!i.sheenRoughnessMap,Se=!!i.specularMap,Ce=!!i.specularColorMap,we=!!i.specularIntensityMap,Te=pe&&!!i.transmissionMap,Ee=pe&&!!i.thicknessMap,et=!!i.gradientMap,tt=!!i.alphaMap,nt=i.alphaTest>0,rt=!!i.alphaHash,it=!!i.extensions,at=0;i.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(at=e.toneMapping);let ot=L?S.isCompressedCubeTexture?S.image[0].mipmaps:S.mipmaps:null,st={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:O,fragmentShader:k,defines:i.defines,customVertexShaderID:A,customFragmentShaderID:j,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:w,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:P,instancingColor:P&&m.instanceColor!==null,instancingMorph:P&&m.morphTexture!==null,outputColorSpace:M===null?e.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:F,envMap:I,envMapMode:I&&S.mapping,envMapPMREM:L,envMapMaxLod:L?ot.length-1:null,envMapSize:L?ot[0].width:null,aoMap:R,lightMap:ne,bumpMap:z,normalMap:B,displacementMap:re,emissiveMap:V,normalMapObjectSpace:B&&i.normalMapType===1,normalMapTangentSpace:B&&i.normalMapType===0,packedNormalMap:B&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ie,roughnessMap:ae,anisotropy:oe,anisotropyMap:me,clearcoat:se,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:H,diffuseRoughness:ce,diffuseRoughnessMap:_e,dispersion:le,retroreflection:ue,iridescence:de,iridescenceMap:ve,iridescenceThicknessMap:ye,sheen:fe,sheenColorMap:be,sheenRoughnessMap:xe,specularMap:Se,specularColorMap:Ce,specularIntensityMap:we,transmission:pe,transmissionMap:Te,thicknessMap:Ee,gradientMap:et,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:tt,alphaTest:nt,alphaHash:rt,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:R&&p(i.aoMap.channel),lightMapUv:ne&&p(i.lightMap.channel),bumpMapUv:z&&p(i.bumpMap.channel),normalMapUv:B&&p(i.normalMap.channel),displacementMapUv:re&&p(i.displacementMap.channel),emissiveMapUv:V&&p(i.emissiveMap.channel),metalnessMapUv:ie&&p(i.metalnessMap.channel),roughnessMapUv:ae&&p(i.roughnessMap.channel),anisotropyMapUv:me&&p(i.anisotropyMap.channel),clearcoatMapUv:he&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ge&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ve&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:be&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:xe&&p(i.sheenRoughnessMap.channel),specularMapUv:Se&&p(i.specularMap.channel),specularColorMapUv:Ce&&p(i.specularColorMap.channel),specularIntensityMapUv:we&&p(i.specularIntensityMap.channel),transmissionMapUv:Te&&p(i.transmissionMap.channel),thicknessMapUv:Ee&&p(i.thicknessMap.channel),alphaMapUv:tt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(B||oe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||tt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&B===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:N,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:at,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&xt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:V&&i.emissiveMap.isVideoTexture===!0&&xt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:it&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(it&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return st.vertexUv1s=c.has(1),st.vertexUv2s=c.has(2),st.vertexUv3s=c.has(3),c.clear(),st},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=_n[t];n=yt.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new es(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function as(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function os(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ss(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function cs(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||os),r.length>1&&r.sort(t||ss),i.length>1&&i.sort(t||ss)}}}function ls(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new cs,e.set(t,[i])):n>=r.length?(i=new cs,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function us(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new he};break;case`SpotLight`:n={position:new H,direction:new H,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new he,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new he,groundColor:new he};break;case`RectAreaLight`:n={color:new he,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function ds(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nn};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nn,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var fs=0;function ps(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ms(e){let t=new us,n=ds(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new H,a=new _e,o=new _e;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(ps);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=fs++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function hs(e){let t=new ms(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function gs(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new hs(e),t.set(n,[a])):r>=i.length?(a=new hs(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var _s=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vs=`uniform sampler2D shadow_pass;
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
}`,ys=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],bs=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],xs=new _e,Ss=new H,Cs=new H;function ws(t,n,r){let a=new i,o=new nn,c=new nn,l=new en,u=new s,d=new Tt,f={},p=r.maxTextureSize,m={0:1,1:0,2:2},h=new _({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nn},radius:{value:4}},vertexShader:_s,fragmentShader:vs}),g=h.clone();g.defines.HORIZONTAL_PASS=1;let v=new vt;v.setAttribute(`position`,new ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new tn(v,h),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(n,r,i){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||n.length===0)return;this.type===2&&(b(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let s=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),f=t.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let m=S!==this.type;m&&r.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let s=0,u=n.length;s<u;s++){let u=n[s],d=u.shadow;if(d===void 0){b(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;o.copy(d.mapSize);let h=d.getFrameExtents();o.multiply(h),c.copy(d.mapSize),(o.x>p||o.y>p)&&(o.x>p&&(c.x=Math.floor(p/h.x),o.x=c.x*h.x,d.mapSize.x=c.x),o.y>p&&(c.y=Math.floor(p/h.y),o.y=c.y*h.y,d.mapSize.y=c.y));let g=t.state.buffers.depth.getReversed();if(d.camera._reversedDepth=g,d.map===null||m===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(u.isPointLight){b(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new wt(o.x,o.y,{format:P,type:ue,minFilter:lt,magFilter:lt,generateMipmaps:!1}),d.map.texture.name=u.name+`.shadowMap`,d.map.depthTexture=new e(o.x,o.y,z),d.map.depthTexture.name=u.name+`.shadowMapDepth`,d.map.depthTexture.format=N,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=st,d.map.depthTexture.magFilter=st}else u.isPointLight?(d.map=new on(o.x),d.map.depthTexture=new re(o.x,et)):(d.map=new wt(o.x,o.y),d.map.depthTexture=new e(o.x,o.y,et)),d.map.depthTexture.name=u.name+`.shadowMap`,d.map.depthTexture.format=N,this.type===1?(d.map.depthTexture.compareFunction=g?518:515,d.map.depthTexture.minFilter=lt,d.map.depthTexture.magFilter=lt):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=st,d.map.depthTexture.magFilter=st);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==o.x||d.map.height!==o.y)&&d.map.setSize(o.x,o.y);let _=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();u.isPointLight!==!0&&d.updateMatrices(u,i);let v=d.camera.layers.mask&0xfffffffe?d.camera.layers:i.layers;for(let e=0;e<_;e++){let n=d.getCamera(e);if(u.isPointLight){let t=d.camera,n=d.matrix,r=u.distance||t.far;r!==t.far&&(t.far=r,t.updateProjectionMatrix()),Ss.setFromMatrixPosition(u.matrixWorld),t.position.copy(Ss),Cs.copy(t.position),Cs.add(ys[e]),t.up.copy(bs[e]),t.lookAt(Cs),t.updateMatrixWorld(),n.makeTranslation(-Ss.x,-Ss.y,-Ss.z),xs.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),d._frustum.setFromProjectionMatrix(xs,t.coordinateSystem,t.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)t.setRenderTarget(d.map,e),t.clear();else{e===0&&(t.setRenderTarget(d.map),t.clear());let n=d.getViewport(e);l.set(c.x*n.x,c.y*n.y,c.x*n.z,c.y*n.w),f.viewport(l)}a=d.getFrustum(e),T(r,i,n,u,v,this.type)}d.isPointLightShadow!==!0&&this.type===3&&C(d,i),d.needsUpdate=!1}S=this.type,x.needsUpdate=!1,t.setRenderTarget(s,u,d)};function C(e,r){let i=n.update(y);h.defines.VSM_SAMPLES!==e.blurSamples&&(h.defines.VSM_SAMPLES=e.blurSamples,g.defines.VSM_SAMPLES=e.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),e.mapPass===null?e.mapPass=new wt(o.x,o.y,{format:P,type:ue}):(e.mapPass.width!==e.map.width||e.mapPass.height!==e.map.height)&&e.mapPass.setSize(e.map.width,e.map.height),h.uniforms.shadow_pass.value=e.map.depthTexture,h.uniforms.resolution.value.set(e.map.width,e.map.height),h.uniforms.radius.value=e.radius,t.setRenderTarget(e.mapPass),t.clear(),t.renderBufferDirect(r,null,i,h,y,null),g.uniforms.shadow_pass.value=e.mapPass.texture,g.uniforms.resolution.value.set(e.map.width,e.map.height),g.uniforms.radius.value=e.radius,t.setRenderTarget(e.map),t.clear(),t.renderBufferDirect(r,null,i,g,y,null)}function w(e,n,r,i){let a=null,o=r.isPointLight===!0?e.customDistanceMaterial:e.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?d:u,t.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=f[e];r===void 0&&(r={},f[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?m[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let e=t.properties.get(a);e.light=r}return a}function T(e,r,i,o,s,c){if(e.visible===!1)return;if(e.layers.test(s)&&(e.isMesh||e.isLine||e.isPoints)&&(e.castShadow||e.receiveShadow&&c===3)&&(!e.frustumCulled||e.intersectsFrustum(a))){e.modelViewMatrix.multiplyMatrices(i.matrixWorldInverse,e.matrixWorld);let a=n.update(e),s=e.material;if(Array.isArray(s)){let n=a.groups;for(let l=0,u=n.length;l<u;l++){let u=n[l],d=s[u.materialIndex];if(d&&d.visible){let n=w(e,d,o,c);e.onBeforeShadow(t,e,r,i,a,n,u),t.renderBufferDirect(i,null,a,n,e,u),e.onAfterShadow(t,e,r,i,a,n,u)}}}else if(s.visible){let n=w(e,s,o,c);e.onBeforeShadow(t,e,r,i,a,n,null),t.renderBufferDirect(i,null,a,n,e,null),e.onAfterShadow(t,e,r,i,a,n,null)}}let l=e.children;for(let e=0,t=l.length;e<t;e++)T(l[e],r,i,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in f){let n=f[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Ts(e,t){let n=new function(){let t=!1,n=new en,r=null,i=new en(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?z(e.DEPTH_TEST):B(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=y[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?z(e.STENCIL_TEST):B(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,b=null,x=null,S=new he(0,0,0),C=0,w=!1,T=null,E=null,D=null,O=null,k=null,A=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,M=0,N=e.getParameter(e.VERSION);N.indexOf(`WebGL`)===-1?N.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),j=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(N)[1]),j=M>=1);let P=null,ee={},te=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),I=new en().fromArray(te),L=new en().fromArray(F);function R(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ne={};ne[e.TEXTURE_2D]=R(e.TEXTURE_2D,e.TEXTURE_2D,1),ne[e.TEXTURE_CUBE_MAP]=R(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[e.TEXTURE_2D_ARRAY]=R(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ne[e.TEXTURE_3D]=R(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),z(e.DEPTH_TEST),r.setFunc(3),ae(!1),oe(1),z(e.CULL_FACE),ie(0);function z(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function B(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let re={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};re[103]=e.MIN,re[104]=e.MAX;let V={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ie(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(B(e.BLEND),p=!1);else if(p===!1&&(z(e.BLEND),p=!0),t!==5){if(t!==m||u!==w){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ot(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:ot(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:ot(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:ot(`WebGLState: Invalid blending: `,t)}g=null,_=null,b=null,x=null,S.set(0,0,0),C=0,m=t,w=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(re[n],re[a]),h=n,v=a),(r!==g||i!==_||o!==b||s!==x)&&(e.blendFuncSeparate(V[r],V[i],V[o],V[s]),g=r,_=i,b=o,x=s),(c.equals(S)===!1||l!==C)&&(e.blendColor(c.r,c.g,c.b,l),S.copy(c),C=l),m=t,w=!1}function ae(t){T!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),T=t)}function oe(t){t===0?B(e.CULL_FACE):(z(e.CULL_FACE),t!==E&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),E=t}function se(t,n,i){t?(z(e.POLYGON_OFFSET_FILL),(O!==n||k!==i)&&(O=n,k=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):B(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:z,disable:B,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ie,setMaterial:function(t,a){t.side===2?B(e.CULL_FACE):z(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ae(o),t.blending===1&&t.transparent===!1?ie(0):ie(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?z(e.SAMPLE_ALPHA_TO_COVERAGE):B(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ae,setCullFace:oe,setLineWidth:function(t){t!==D&&(j&&e.lineWidth(t),D=t)},setPolygonOffset:se,setScissorTest:function(t){t?z(e.SCISSOR_TEST):B(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+A-1),P!==t&&(e.activeTexture(t),P=t)},bindTexture:function(t,n,r){r===void 0&&(r=P===null?e.TEXTURE0+A-1:P);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(P!==r&&(e.activeTexture(r),P=r),e.bindTexture(t,n||ne[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[P];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){ot(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){ot(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){ot(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){ot(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){ot(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){ot(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){ot(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){ot(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){ot(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){ot(`WebGLState:`,e)}},scissor:function(t){I.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),I.copy(t))},viewport:function(t){L.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),L.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},P=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,b=null,x=null,S=new he(0,0,0),C=0,w=!1,T=null,E=null,D=null,O=null,k=null,I.set(0,0,e.canvas.width,e.canvas.height),L.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function Es(e,t,n,i,a,o,s){let c=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,l=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),u=new nn,d=new WeakMap,f=new Set,p,m=new WeakMap,g=new Set,_=new FinalizationRegistry(e=>g.delete(e)),v=!1;try{v=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function y(e,t){return v?new OffscreenCanvas(e,t):ee(`canvas`)}function x(e,t,n){let r=1,i=ve(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);p===void 0&&(p=y(n,a));let o=t?y(n,a):p;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),b(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&b(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function S(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function C(t){e.generateMipmap(t)}function w(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];b(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||b(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?pt:xt.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function D(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,b(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function O(e,t){return S(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function k(e){let t=new WeakRef(e);i.get(e).__ref=t,g.add(t),_.register(e,t,t)}function A(e){let t=i.get(e).__ref;t!==void 0&&(g.delete(t),_.unregister(t))}function j(e){N(e.target)}function M(e){P(e.target)}function N(e){e.removeEventListener(`dispose`,j),A(e),F(e),e.isVideoTexture&&d.delete(e),e.isHTMLTexture&&f.delete(e)}function P(e){e.removeEventListener(`dispose`,M),A(e),L(e)}function F(e){let t=i.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=m.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&I(e),Object.keys(r).length===0&&m.delete(n)}i.remove(e)}function I(t){let n=i.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,a=m.get(r);delete a[n.__cacheKey],s.memory.textures--}function L(t){let n=i.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&N(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=i.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),s.memory.textures--),i.remove(a[t])}i.remove(t)}let R=0;function ne(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function z(t,r){let a=i.get(t);if(t.isVideoTexture&&function(e){let t=s.render.frame;d.get(e)!==t&&(d.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)b(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)b(`WebGLRenderer: Texture marked for update but image is incomplete`);else{le(a,t,r);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+r)}function B(t,r){let a=i.get(t);t.version>0&&a.__version!==t.version?ue(a,t,r):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+r)}let re={[h]:e.REPEAT,[we]:e.CLAMP_TO_EDGE,[te]:e.MIRRORED_REPEAT},V={[st]:e.NEAREST,[rt]:e.NEAREST_MIPMAP_NEAREST,[r]:e.NEAREST_MIPMAP_LINEAR,[lt]:e.LINEAR,[xe]:e.LINEAR_MIPMAP_NEAREST,[bt]:e.LINEAR_MIPMAP_LINEAR},ie={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ae(n,r){let o=r.magFilter,s=r.minFilter;if(r.type===1015&&r.format!==1026&&r.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&E(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=st,s=s!==1003&&s!==1006&&r.mipmaps.length>0?rt:st),e.texParameteri(n,e.TEXTURE_WRAP_S,re[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,re[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,re[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,V[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,V[s]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ie[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||i.get(r).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,a.getMaxAnisotropy())),i.get(r).__currentAnisotropy=r.anisotropy}}}function oe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,j),k(n));let i=n.source,a=m.get(i);a===void 0&&(a={},m.set(i,a));let o=ne(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&I(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function se(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ce(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=se(n.start,r.width,4),c=se(t.start,r.width,4);n.start<=i+1&&a===c&&se(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function le(t,r,s){let c=e.TEXTURE_2D;(r.isDataArrayTexture||r.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),r.isData3DTexture&&(c=e.TEXTURE_3D);let l=oe(t,r),u=r.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=i.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&r.image instanceof ImageBitmap)){let t=xt.getPrimaries(xt.workingColorSpace),i=r.colorSpace===``?null:xt.getPrimaries(r.colorSpace),a=r.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment);let i=x(r.image,!1,a.maxTextureSize);i=_e(r,i);let p=o.convert(r.format,r.colorSpace),m=o.convert(r.type),h=T(r.internalFormat,p,m,r.normalized,r.colorSpace,r.isVideoTexture);ae(c,r);let g,_=r.mipmaps,v=r.isVideoTexture!==!0,y=d.__version===void 0||l===!0,w=u.dataReady,E=O(r,i);if(r.isDepthTexture)h=D(r.format===it,r.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,i.width,i.height):n.texImage2D(e.TEXTURE_2D,0,h,i.width,i.height,0,p,m,null));else if(r.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,E,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],v?w&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);r.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,E,h,i.width,i.height),w&&ce(r,i,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,i.width,i.height,0,p,m,i.data)}else if(r.isCompressedTexture){if(r.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,h,_[0].width,_[0].height,i.depth);for(let t=0,a=_.length;t<a;t++)if(g=_[t],r.format!==1023){if(p!==null){if(v){if(w){if(r.layerUpdates.size>0){let i=nt(g.width,g.height,r.format,r.type);for(let a of r.layerUpdates){let r=g.data.subarray(a*i/g.data.BYTES_PER_ELEMENT,(a+1)*i/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,g.width,g.height,1,p,r)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,i.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,i.depth,0,g.data,0,0)}else b(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?w&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,i.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,i.depth,0,p,m,g.data);r.layerUpdates.size>0&&r.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,E,h,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],r.format===1023?v?w&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?b(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?w&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(r.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,h,i.width,i.height,i.depth),w){if(r.layerUpdates.size>0){let t=nt(i.width,i.height,r.format,r.type);for(let a of r.layerUpdates){let r=i.data.subarray(a*t/i.data.BYTES_PER_ELEMENT,(a+1)*t/i.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,i.width,i.height,1,p,m,r)}r.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,i.width,i.height,i.depth,p,m,i.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,i.width,i.height,i.depth,0,p,m,i.data)}else if(r.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,E,h,i.width,i.height,i.depth),w&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,i.width,i.height,i.depth,p,m,i.data)):n.texImage3D(e.TEXTURE_3D,0,h,i.width,i.height,i.depth,0,p,m,i.data);else if(r.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,E,h,i.width,i.height);else{let t=i.width,r=i.height;for(let i=0;i<E;i++)n.texImage2D(e.TEXTURE_2D,i,h,t,r,0,p,m,null),t>>=1,r>>=1}}}else if(r.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),i.hasAttribute(`drawable`)||i.setAttribute(`drawable`,``),i.parentNode!==a){a.appendChild(i),f.add(r),a.onpaint=e=>{let t=e.changedElements;for(let e of f)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(i)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,i,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=ve(_[0]);n.texStorage2D(e.TEXTURE_2D,E,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],v?w&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);r.generateMipmaps=!1}else if(v){if(y){let t=ve(i);n.texStorage2D(e.TEXTURE_2D,E,h,t.width,t.height)}w&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,i)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,i);S(r)&&r.mipmapsAutoUpdate===!0&&C(c),d.__version=u.version,r.onUpdate&&r.onUpdate(r)}t.__version=r.version}function ue(t,r,s){if(r.image.length!==6)return;let c=oe(t,r),l=r.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=i.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=xt.getPrimaries(xt.workingColorSpace),i=r.colorSpace===``?null:xt.getPrimaries(r.colorSpace),d=r.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=r.isCompressedTexture||r.image[0].isCompressedTexture,p=r.image[0]&&r.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=x(r.image[e],!0,a.maxCubemapSize):m[e]=p?r.image[e].image:r.image[e],m[e]=_e(r,m[e]);let h=m[0],g=o.convert(r.format,r.colorSpace),_=o.convert(r.type),v=T(r.internalFormat,g,_,r.normalized,r.colorSpace),y=r.isVideoTexture!==!0,w=u.__version===void 0||c===!0,E=l.dataReady,k=O(r,h),A;if(ae(e.TEXTURE_CUBE_MAP,r),r.isDepthTexture){if(v=D(r.format===it,r.type),w){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&w&&n.texStorage2D(e.TEXTURE_CUBE_MAP,k,v,h.width,h.height);for(let t=0;t<6;t++){A=m[t].mipmaps;for(let i=0;i<A.length;i++){let a=A[i];r.format===1023?y?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,v,a.width,a.height,0,g,_,a.data):g===null?b(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,v,a.width,a.height,0,a.data)}}}else{if(A=r.mipmaps,y&&w){A.length>0&&k++;let t=ve(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,k,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<A.length;r++){let i=A[r].image[t].image;y?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<A.length;r++){let i=A[r];y?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}S(r)&&r.mipmapsAutoUpdate===!0&&C(e.TEXTURE_CUBE_MAP),u.__version=l.version,r.onUpdate&&r.onUpdate(r)}t.__version=r.version}function de(t,r,a,s,l,u){let d=o.convert(a.format,a.colorSpace),f=o.convert(a.type),p=T(a.internalFormat,d,f,a.normalized,a.colorSpace),m=i.get(r),h=i.get(a);if(h.__renderTarget=r,!m.__hasExternalTextures){let t=Math.max(1,r.width>>u),i=Math.max(1,r.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,i,r.depth,0,d,f,null):n.texImage2D(l,u,p,t,i,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),H(r)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,h.__webglTexture,0,ge(r)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function fe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=D(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;H(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],s=o.convert(a.format,a.colorSpace),l=o.convert(a.type),u=T(a.internalFormat,s,l,a.normalized,a.colorSpace);H(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function pe(t,r,a){let o=r.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(r.depthTexture&&r.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=i.get(r.depthTexture);s.__renderTarget=r;let l=o?r.depthTexture.image[0]:r.depthTexture.image;s.__webglTexture&&l.width===r.width&&l.height===r.height||(l.width=r.width,l.height=r.height,r.depthTexture.needsUpdate=!0),o?B(r.depthTexture,0):z(r.depthTexture,0);let u=s.__webglTexture,d=ge(r),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=r.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(r.depthTexture.format===1026)H(r)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(r.depthTexture.format===1027)H(r)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function me(t){let r=i.get(t),a=t.isWebGLCubeRenderTarget===!0;if(r.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(r.__depthDisposeCallback&&r.__depthDisposeCallback(),e){let t=()=>{delete r.__boundDepthTexture,delete r.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),r.__depthDisposeCallback=t}r.__boundDepthTexture=e}if(t.depthTexture&&!r.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)pe(r.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?pe(r.__webglFramebuffer[0],t,0):pe(r.__webglFramebuffer,t,0)}else if(a){r.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[i]),r.__webglDepthbuffer[i]===void 0)r.__webglDepthbuffer[i]=e.createRenderbuffer(),fe(r.__webglDepthbuffer[i],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=r.__webglDepthbuffer[i];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer),r.__webglDepthbuffer===void 0)r.__webglDepthbuffer=e.createRenderbuffer(),fe(r.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=r.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,i)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let he=[];function ge(e){return Math.min(a.maxSamples,e.samples)}function H(e){let n=i.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function _e(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(xt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&b(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):ot(`WebGLTextures: Unsupported texture color space:`,n)),t}function ve(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(u.width=e.naturalWidth||e.width,u.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(u.width=e.displayWidth,u.height=e.displayHeight):(u.width=e.width,u.height=e.height),u}this.allocateTextureUnit=function(){let e=R;return e>=a.maxTextures&&b(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+a.maxTextures),R+=1,e},this.resetTextureUnits=function(){R=0},this.getTextureUnits=function(){return R},this.setTextureUnits=function(e){R=e},this.setTexture2D=z,this.setTexture2DArray=function(t,r){let a=i.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,r):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+r))},this.setTexture3D=function(t,r){let a=i.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,r):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+r)},this.setTextureCube=B,this.rebindTextures=function(t,n,r){let a=i.get(t);n!==void 0&&de(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&me(t)},this.setupRenderTarget=function(t){let r=t.texture,a=i.get(t),c=i.get(r);t.addEventListener(`dispose`,M),k(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=r.version,s.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(r.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<r.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(r.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<r.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=i.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),s.memory.textures++)}if(t.samples>0&&H(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=o.convert(r.format,r.colorSpace),s=o.convert(r.type),c=T(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ge(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),fe(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ae(e.TEXTURE_CUBE_MAP,r);for(let n=0;n<6;n++)if(r.mipmaps.length>0)for(let i=0;i<r.mipmaps.length;i++)de(a.__webglFramebuffer[n][i],t,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,i);else de(a.__webglFramebuffer[n],t,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);S(r)?C(e.TEXTURE_CUBE_MAP):r.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),n.unbindTexture()}else if(d){for(let r=0,o=l.length;r<o;r++){let o=l[r],s=i.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),ae(c,o),de(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+r,c,0),S(o)&&C(c)}n.unbindTexture()}else{let i=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(i=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(i,c.__webglTexture),ae(i,r),r.mipmaps.length>0)for(let n=0;n<r.mipmaps.length;n++)de(a.__webglFramebuffer[n],t,r,e.COLOR_ATTACHMENT0,i,n);else de(a.__webglFramebuffer,t,r,e.COLOR_ATTACHMENT0,i,0);S(r)?C(i):r.mipmaps.length>0&&e.texParameteri(i,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&me(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let r=0,a=t.length;r<a;r++){let a=t[r];if(S(a)&&a.mipmapsAutoUpdate===!0){let t=w(e),r=i.get(a).__webglTexture;n.bindTexture(t,r),C(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(H(t)===!1){let r=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=i.get(t),d=r.length>1;if(d)for(let t=0;t<r.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<r.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=i.get(r[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),l===!0&&(he.length=0,he.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&he.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,he))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<r.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=i.get(r[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&l){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=de,this.useMultisampledRTT=H,this.dispose=function(){for(let e of g){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?P(t):N(t))}g.clear(),f.clear()}}function ec(e,t){return{convert:function(n,r=``){let i,a=xt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var tc=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nc=`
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

}`,rc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new F(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _({vertexShader:tc,fragmentShader:nc,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tn(new B(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ic=class extends k{constructor(t,n){super();let r=this,i=null,a=1,o=null,s=`local-floor`,c=1,l=null,u=null,d=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,g=new rc,_={},v=n.getContextAttributes(),y=null,S=null,C=[],T=[],E=new nn,D=null,O=null,k=new x;k.viewport=new en;let A=new x;A.viewport=new en;let j=[k,A],M=new tt,P=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new ae,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new ae,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new ae,C[e]=t),t.getHandSpace()};function te(e){let t=T.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,l||o),n.dispatchEvent({type:e.type,data:e.inputSource}))}function I(){i.removeEventListener(`select`,te),i.removeEventListener(`selectstart`,te),i.removeEventListener(`selectend`,te),i.removeEventListener(`squeeze`,te),i.removeEventListener(`squeezestart`,te),i.removeEventListener(`squeezeend`,te),i.removeEventListener(`end`,I),i.removeEventListener(`inputsourceschange`,L);for(let e=0;e<C.length;e++){let t=T[e];t!==null&&(T[e]=null,C[e].disconnect(t))}P=null,ee=null,g.reset();for(let e in _)delete _[e];if(t.setRenderTarget(y),p=null,f=null,d=null,i=null,S=null,B.stop(),r.isPresenting=!1,t.setPixelRatio(D),t.setSize(E.width,E.height,!1),O!==null){let e=O.camera;e.fov=O.fov,e.zoom=O.zoom,e.updateProjectionMatrix(),O=null}r.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){a=e,r.isPresenting===!0&&b(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){s=e,r.isPresenting===!0&&b(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(e){l=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&h&&(d=new XRWebGLBinding(i,n)),d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(u){if((i=u)!==null){if(y=t.getRenderTarget(),i.addEventListener(`select`,te),i.addEventListener(`selectstart`,te),i.addEventListener(`selectend`,te),i.addEventListener(`squeeze`,te),i.addEventListener(`squeezestart`,te),i.addEventListener(`squeezeend`,te),i.addEventListener(`end`,I),i.addEventListener(`inputsourceschange`,L),v.xrCompatible!==!0&&await n.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(E),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let r=null,o=null,s=null;v.depth&&(s=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,r=v.stencil?it:N,o=v.stencil?ft:et);let c={colorFormat:n.RGBA8,depthFormat:s,scaleFactor:a};d=this.getBinding(),f=d.createProjectionLayer(c),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new wt(f.textureWidth,f.textureHeight,{format:me,type:be,depthTexture:new e(f.textureWidth,f.textureHeight,o,void 0,void 0,void 0,void 0,void 0,void 0,r),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let e={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(i,n,e),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new wt(p.framebufferWidth,p.framebufferHeight,{format:me,type:be,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(s),B.setContext(i),B.start(),r.isPresenting=!0,r.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function L(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=T.indexOf(n);r>=0&&(T[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=T.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=T.length){T.push(n),r=e;break}else if(T[e]===null){T[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function R(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(i===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),M.near=A.near=k.near=t,M.far=A.far=k.far=n,(P!==M.near||ee!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,ee=M.far),M.layers.mask=e.layers.mask|6,k.layers.mask=M.layers.mask&-5,A.layers.mask=M.layers.mask&-3;let r=e.parent,a=M.cameras;R(M,r);for(let e=0;e<a.length;e++)R(a[e],r);M.projectionMatrix.copy(k.projectionMatrix),M.projectionMatrixInverse.copy(k.projectionMatrixInverse),O===null&&e.isPerspectiveCamera&&(O={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,M,r)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=w*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return c},this.setFoveation=function(e){c=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)},this.getCameraTexture=function(e){return _[e]};let z=null,B=new rn;B.setAnimationLoop(function(e,n){if(u=n.getViewerPose(l||o),m=n,u!==null){let e=u.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let n=!1;e.length!==M.cameras.length&&(M.cameras.length=0,n=!0);for(let r=0;r<e.length;r++){let i=e[r],a=null;if(p!==null)a=p.getViewport(i);else{let e=d.getViewSubImage(f,i);a=e.viewport,r===0&&(t.setRenderTargetTextures(S,e.colorTexture,e.depthStencilTexture),t.setRenderTarget(S))}let o=j[r];o===void 0&&(o=new x,o.layers.enable(r),o.viewport=new en,j[r]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),r===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),n===!0&&M.cameras.push(o)}let a=i.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&i.depthUsage==`gpu-optimized`&&h){d=r.getBinding();let t=d.getDepthInformation(e[0]);t&&t.isValid&&t.texture&&g.init(t,i.renderState)}if(a&&a.includes(`camera-access`)&&h){t.state.unbindTexture(),d=r.getBinding();for(let t=0;t<e.length;t++){let n=e[t].camera;if(n){let e=_[n];e||(e=new F,_[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=T[e],r=C[e];t!==null&&r!==void 0&&r.update(t,n,l||o)}z&&z(e,n),n.detectedPlanes&&r.dispatchEvent({type:`planesdetected`,data:n}),m=null}),this.setAnimationLoop=function(e){z=e},this.dispose=function(){}}},ac=new _e,oc=new G;oc.set(-1,0,0,0,1,0,0,0,1);function sc(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ac.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(oc),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,O(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function cc(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?b(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):b(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var lc=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),uc=null;function dc(){return uc===null&&(uc=new c(lc,16,16,P,ue),uc.name=`DFG_LUT`,uc.minFilter=lt,uc.magFilter=lt,uc.wrapS=we,uc.wrapT=we,uc.generateMipmaps=!1,uc.needsUpdate=!0),uc}var fc=class{constructor(e={}){let{canvas:t=l(),context:n=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:c=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:m=!1,outputBufferType:h=be}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);_=n.getContextAttributes().alpha}else _=s;let y=h,x=new Set([ne,at,I]),S=new Set([be,et,St,ft,Te,ge]),C=new Uint32Array(4),w=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,D=null,O=[],k=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,N=!1,P=null,ee=null,te=null,F=null;this._outputColorSpace=v;let L=0,R=0,z=null,B=-1,re=null,V=new en,ie=new en,ae=null,oe=new he(0),se=0,ce=t.width,de=t.height,fe=1,pe=null,me=null,ve=new en(0,0,ce,de),ye=new en(0,0,ce,de),xe=!1,Se=new i,Ce=new le,we=!1,Ee=!1,tt=new _e,nt=new H,rt=new en,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function ct(){return z===null?fe:1}let U=n;function lt(e,n){return t.getContext(e,n)}let ut,dt,W,pt,mt,ht,gt,_t,vt,yt,Ct,Tt,Et,tn,nn,G,K,on,sn,cn,ln,un,dn;try{let e={alpha:!0,depth:r,stencil:a,antialias:c,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,mn,!1),t.addEventListener(`webglcontextrestored`,hn,!1),t.addEventListener(`webglcontextcreationerror`,gn,!1),U===null){let t=`webgl2`;if((U=lt(t,e))===null)throw lt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}fn()}catch(e){throw t.removeEventListener(`webglcontextlost`,mn,!1),t.removeEventListener(`webglcontextrestored`,hn,!1),t.removeEventListener(`webglcontextcreationerror`,gn,!1),ot(`WebGLRenderer: `+e.message),e}function fn(){ut=new fr(U),ut.init(),ln=new ec(U,ut),dt=new wn(U,ut,e,ln),W=new Ts(U,ut),dt.reversedDepthBuffer&&m&&W.buffers.depth.setReversed(!0),ee=U.createFramebuffer(),te=U.createFramebuffer(),F=U.createFramebuffer(),pt=new hr(U),mt=new as,ht=new Es(U,ut,W,mt,dt,ln,pt),gt=new dr(M),_t=new an(U),un=new Sn(U,_t),vt=new pr(U,_t,pt,un),yt=new _r(U,vt,_t,un,pt),on=new gr(U,dt,ht),nn=new Tn(mt),Ct=new is(M,gt,ut,dt,un,nn),Tt=new sc(M,mt),Et=new ls,tn=new gs(ut),K=new xn(M,gt,W,yt,_,u),G=new ws(M,yt,dt),dn=new cc(U,pt,dt,W),sn=new Cn(U,ut,pt),cn=new mr(U,ut,pt),pt.programs=Ct.programs,M.capabilities=dt,M.extensions=ut,M.properties=mt,M.renderLists=Et,M.shadowMap=G,M.state=W,M.info=pt}y!==1009&&(A=new yr(y,t.width,t.height,c,r,a));let pn=new ic(M,U);this.xr=pn,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(e){e!==void 0&&e!==fe&&(fe=e,this.setSize(ce,de,!1))},this.getSize=function(e){return e.set(ce,de)},this.setSize=function(e,n,r=!0){pn.isPresenting?b(`WebGLRenderer: Can't change size while VR device is presenting.`):(ce=e,de=n,t.width=Math.floor(e*fe),t.height=Math.floor(n*fe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ce*fe,de*fe).floor()},this.setDrawingBufferSize=function(e,n,r){ce=e,de=n,fe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(y===1009)ot(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){b(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}A.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(V)},this.getViewport=function(e){return e.copy(ve)},this.setViewport=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),W.viewport(V.copy(ve).multiplyScalar(ct()).round())},this.getScissor=function(e){return e.copy(ye)},this.setScissor=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),W.scissor(ie.copy(ye).multiplyScalar(ct()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(e){W.setScissorTest(xe=e)},this.setOpaqueSort=function(e){pe=e},this.setTransparentSort=function(e){me=e},this.getClearColor=function(e){return e.copy(K.getClearColor())},this.setClearColor=function(){K.setClearColor(...arguments)},this.getClearAlpha=function(){return K.getClearAlpha()},this.setClearAlpha=function(){K.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(z!==null){let t=z.texture.format;e=x.has(t)}if(e){let e=z.texture.type,t=S.has(e),n=K.getClearColor(),r=K.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(C[0]=i,C[1]=a,C[2]=o,C[3]=r,U.clearBufferuiv(U.COLOR,0,C)):(w[0]=i,w[1]=a,w[2]=o,w[3]=r,U.clearBufferiv(U.COLOR,0,w))}else r|=U.COLOR_BUFFER_BIT}t&&(r|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&U.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),P=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,mn,!1),t.removeEventListener(`webglcontextrestored`,hn,!1),t.removeEventListener(`webglcontextcreationerror`,gn,!1),A!==null&&A.dispose(),K.dispose(),Et.dispose(),tn.dispose(),ht.dispose(),mt.dispose(),gt.dispose(),yt.dispose(),vt.dispose(),un.dispose(),dn.dispose(),Ct.dispose(),pn.dispose(),pn.removeEventListener(`sessionstart`,yn),pn.removeEventListener(`sessionend`,bn),En.stop()};function mn(e){e.preventDefault(),j(`WebGLRenderer: Context Lost.`),N=!0}function hn(){j(`WebGLRenderer: Context Restored.`),N=!1;let e=pt.autoReset,t=G.enabled,n=G.autoUpdate,r=G.needsUpdate,i=G.type;fn(),pt.autoReset=e,G.enabled=t,G.autoUpdate=n,G.needsUpdate=r,G.type=i}function gn(e){ot(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function q(e){let t=e.target;t.removeEventListener(`dispose`,q),function(e){(function(e){let t=mt.get(e).programs;t!==void 0&&(t.forEach(function(e){Ct.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Ct.releaseShaderCache(e)})(e),mt.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=it);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=ur(e,t,n,r,i);W.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=vt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;un.setup(i,r,s,n,c);let h,g=sn;if(c!==null&&(h=_t.get(c),(g=cn).setIndex(h)),i.isMesh)r.wireframe===!0?(W.setLineWidth(r.wireframeLinewidth*ct()),g.setMode(U.LINES)):g.setMode(U.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),W.setLineWidth(e*ct()),i.isLineSegments?g.setMode(U.LINES):i.isLineLoop?g.setMode(U.LINE_LOOP):g.setMode(U.LINE_STRIP)}else i.isPoints?g.setMode(U.POINTS):i.isSprite&&g.setMode(U.TRIANGLES);if(i.isBatchedMesh){if(ut.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?_t.get(c).bytesPerElement:1,o=mt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(U,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function _n(e,t,n,r){P!==null&&e.isNodeMaterial&&P.setObject(r,e),we===!0&&nn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,or(e,t,r),e.side=0,e.needsUpdate=!0,or(e,t,r),e.side=2):or(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),P!==null&&P.renderStart(e,t,n),D=tn.get(n),D.init(t),k.push(D),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(D.pushLight(e),e.castShadow&&D.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(D.pushLight(e),e.castShadow&&D.pushShadow(e))}),D.setupLights(),P!==null&&P.updateLights(D.state.lightsArray),Ee=this.localClippingEnabled,(we=nn.init(this.clippingPlanes,Ee))===!0&&nn.setGlobalState(this.clippingPlanes,t),P!==null&&G.render(D.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];_n(o,n,t,e),r.add(o)}else _n(i,n,t,e),r.add(i)}}),D=k.pop(),P!==null&&P.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=mt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ut.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let vn=null;function yn(){En.stop()}function bn(){En.start()}let En=new rn;En.setAnimationLoop(function(e){vn&&vn(e)}),typeof self<`u`&&En.setContext(self),this.setAnimationLoop=function(e){vn=e,pn.setAnimationLoop(e),e===null?En.stop():En.start()},pn.addEventListener(`sessionstart`,yn),pn.addEventListener(`sessionend`,bn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){ot(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(N===!0)return;P!==null&&P.renderStart(e,t);let n=pn.enabled===!0&&pn.isPresenting===!0,r=A!==null&&(z===null||n)&&A.begin(M,z);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),pn.enabled===!0&&pn.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(pn.cameraAutoUpdate===!0&&pn.updateCamera(t),t=pn.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,z),D=tn.get(e,k.length),D.init(t),D.state.textureUnits=ht.getTextureUnits(),k.push(D),tt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ce.setFromArrayCamera(t):Se.setFromProjectionMatrix(tt,o,t.reversedDepth),Ee=this.localClippingEnabled,we=nn.init(this.clippingPlanes,Ee),E=Et.get(e,O.length),E.init(),O.push(E),this.info.render.frame++,pn.enabled===!0&&pn.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&er(e,t,-1/0,M.sortObjects)}er(e,t,0,M.sortObjects),E.finish(),P!==null&&P.updateLights(D.state.lightsArray),M.sortObjects===!0&&E.sort(pe,me),(st=pn.enabled===!1||pn.isPresenting===!1||pn.hasDepthSensing()===!1)&&K.addToRenderList(E,e),this.info.autoReset===!0&&this.info.reset(),we===!0&&nn.beginShadows();let i=D.state.shadowsArray;if(G.render(i,e,t),we===!0&&nn.endShadows(),(r&&A.hasRenderPass())===!1){let n=E.opaque,r=E.transmissive;if(D.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)nr(n,r,e,i[t]);st&&K.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];tr(E,e,n,n.viewport)}}else r.length>0&&nr(n,r,e,t),st&&K.render(e),tr(E,e,t)}z!==null&&R===0&&(ht.updateMultisampleRenderTarget(z),ht.updateRenderTargetMipmap(z)),r&&A.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),un.resetDefaultState(),B=-1,re=null,k.pop(),k.length>0?(D=k[k.length-1],ht.setTextureUnits(D.state.textureUnits),we===!0&&nn.setGlobalState(M.clippingPlanes,D.state.camera)):D=null,O.pop(),E=O.length>0?O[O.length-1]:null,P!==null&&P.renderEnd()};function er(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)D.pushLight(e),e.castShadow&&D.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&rt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(tt);let i=yt.update(e),a=e.material;a.visible&&E.push(e,i,a,n,rt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=yt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),rt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),rt.copy(e.boundingSphere.center)),rt.applyMatrix4(e.matrixWorld).applyMatrix4(tt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&E.push(e,i,c,n,rt.z,s,t)}}else a.visible&&E.push(e,i,a,n,rt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)er(i[e],t,n,r)}function tr(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;D.setupLightsView(n),we===!0&&nn.setGlobalState(M.clippingPlanes,n),r&&W.viewport(V.copy(r)),i.length>0&&rr(i,t,n),a.length>0&&rr(a,t,n),o.length>0&&rr(o,t,n),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function nr(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[r.id]===void 0){let e=ut.has(`EXT_color_buffer_half_float`)||ut.has(`EXT_color_buffer_float`);D.state.transmissionRenderTarget[r.id]=new wt(1,1,{generateMipmaps:!0,type:e?ue:be,minFilter:bt,samples:Math.max(4,dt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let i=D.state.transmissionRenderTarget[r.id],o=r.viewport||V;i.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),c=M.getActiveCubeFace(),l=M.getActiveMipmapLevel();M.setRenderTarget(i),M.getClearColor(oe),(se=M.getClearAlpha())<1&&M.setClearColor(0xffffff,.5),M.clear(),st&&K.render(n);let u=M.toneMapping;M.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),D.setupLightsView(r),we===!0&&nn.setGlobalState(M.clippingPlanes,r),rr(e,n,r),ht.updateMultisampleRenderTarget(i),ht.updateRenderTargetMipmap(i),ut.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,ir(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ht.updateMultisampleRenderTarget(i),ht.updateRenderTargetMipmap(i))}M.setRenderTarget(s,c,l),M.setClearColor(oe,se),d!==void 0&&(r.viewport=d),M.toneMapping=u}function rr(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ir(o,t,n,s,l,c)}}function ir(e,t,n,r,i,a){P!==null&&i.isNodeMaterial&&P.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function ar(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function or(e,t,n){t.isScene!==!0&&(t=it);let r=mt.get(e),i=D.state.lights,a=D.state.shadowsArray,o=i.state.version,s=Ct.getParameters(e,i.state,a,t,n,D.state.lightProbeGridArray),c=Ct.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=gt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,q),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return lr(e,s),d}else s.uniforms=Ct.getUniforms(e),P!==null&&e.isNodeMaterial&&P.build(e,n,s),e.onBeforeCompile(s,M),d=Ct.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=nn.uniform),lr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ar(D.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function sr(e,t,n,r,i){let a=mt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=or(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function cr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=to.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function lr(e,t){let n=mt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ur(e,t,n,r,i){t.isScene!==!0&&(t=it),ht.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=z===null?M.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:xt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=gt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=mt.get(r),y=D.state.lights;if(we===!0&&(Ee===!0||e!==re)){let t=e===re&&r.id===B;nn.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==nn.numPlanes||v.numIntersection!==nn.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===ar(D.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?sr(r,t,i,s,h):or(r,t,i),P&&r.isNodeMaterial&&P.onUpdateProgram(r,S,v));let C=!1,w=!1,E=!1,O=S.getUniforms(),k=v.uniforms;if(W.useProgram(S.program)&&(E=w=C=!0),r.id!==B&&(B=r.id,w=!0),C||re!==e){W.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(U,`projectionMatrix`,e.projectionMatrix),O.setValue(U,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(U,nt.setFromMatrixPosition(e.matrixWorld)),dt.logarithmicDepthBuffer&&O.setValue(U,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(U,`isOrthographic`,e.isOrthographicCamera===!0),re!==e&&(re=e,E=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(U,`sunShadowMap`,y.state.sunShadowMap,ht),y.state.directionalShadowMap.length>0&&O.setValue(U,`directionalShadowMap`,y.state.directionalShadowMap,ht),y.state.spotShadowMap.length>0&&O.setValue(U,`spotShadowMap`,y.state.spotShadowMap,ht),y.state.pointShadowMap.length>0&&O.setValue(U,`pointShadowMap`,y.state.pointShadowMap,ht)),i.isSkinnedMesh){O.setOptional(U,i,`bindMatrix`),O.setOptional(U,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(U,`boneTexture`,e.boneTexture,ht))}i.isBatchedMesh&&(O.setOptional(U,i,`batchingTexture`),O.setValue(U,`batchingTexture`,i._matricesTexture,ht),O.setOptional(U,i,`batchingIdTexture`),O.setValue(U,`batchingIdTexture`,i._indirectTexture,ht),O.setOptional(U,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(U,`batchingColorTexture`,i._colorsTexture,ht));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&on.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(U,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=dc()),w){if(O.setValue(U,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&vr(k,E),a&&r.fog===!0&&Tt.refreshFogUniforms(k,a),Tt.refreshMaterialUniforms(k,r,fe,de,D.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=T,t=0;for(let n of D.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution,k.probesIntensity.value=e.intensity}to.upload(U,cr(v),k,ht)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(to.upload(U,cr(v),k,ht),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(U,`center`,i.center),O.setValue(U,`modelViewMatrix`,i.modelViewMatrix),O.setValue(U,`normalMatrix`,i.normalMatrix),O.setValue(U,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];dn.update(n,S),dn.bind(n,S)}}return S}function vr(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(e,t,n){let r=mt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),mt.get(e.texture).__webglTexture=t,mt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=mt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){z=e,L=t,R=n;let r=null,i=!1,a=!1;if(e){let o=mt.get(e);if(o.__useDefaultFramebuffer!==void 0){W.bindFramebuffer(U.FRAMEBUFFER,o.__webglFramebuffer),V.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest,W.viewport(V),W.scissor(ie),W.setScissorTest(ae),B=-1;return}if(o.__webglFramebuffer===void 0)ht.setupRenderTarget(e);else if(o.__hasExternalTextures)ht.rebindTextures(e,mt.get(e.texture).__webglTexture,mt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&mt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ht.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=mt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ht.useMultisampledRTT(e)===!1?mt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,V.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest}else V.copy(ve).multiplyScalar(fe).round(),ie.copy(ye).multiplyScalar(fe).round(),ae=xe;if(n!==0&&(r=ee),W.bindFramebuffer(U.FRAMEBUFFER,r)&&W.drawBuffers(e,r),W.viewport(V),W.scissor(ie),W.setScissorTest(ae),i){let r=mt.get(e.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=mt.get(e.textures[t]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=mt.get(e.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,t.__webglTexture,n)}B=-1};function br(e){let t=mt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=dt.textureFormatReadable(e.format),t.__typeReadable=dt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){ot(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=mt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=W.getBoundFramebuffer(U.READ_FRAMEBUFFER);W.bindFramebuffer(U.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+s);let u=br(o);if(u.__formatReadable===!1){ot(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){ot(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&U.readPixels(t,n,r,i,ln.convert(c),ln.convert(l),a)}finally{W.bindFramebuffer(U.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=mt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=W.getBoundFramebuffer(U.READ_FRAMEBUFFER);W.bindFramebuffer(U.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+s);let f=br(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,p),U.bufferData(U.PIXEL_PACK_BUFFER,a.byteLength,U.STREAM_READ),U.readPixels(t,n,r,i,ln.convert(u),ln.convert(d),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),W.bindFramebuffer(U.READ_FRAMEBUFFER,o);let m=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await g(U,m,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,p),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,a),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(p),U.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ht.setTexture2D(e,0),W.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,n,0,0,o,s,i,a),W.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ln.convert(t.format),_=ln.convert(t.type),v;t.isData3DTexture?(ht.setTexture3D(t,0),v=U.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ht.setTexture2DArray(t,0),v=U.TEXTURE_2D_ARRAY):(ht.setTexture2D(t,0),v=U.TEXTURE_2D),W.activeTexture(U.TEXTURE0),W.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,t.flipY),W.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),W.pixelStorei(U.UNPACK_ALIGNMENT,t.unpackAlignment);let y=W.getParameter(U.UNPACK_ROW_LENGTH),b=W.getParameter(U.UNPACK_IMAGE_HEIGHT),x=W.getParameter(U.UNPACK_SKIP_PIXELS),S=W.getParameter(U.UNPACK_SKIP_ROWS),C=W.getParameter(U.UNPACK_SKIP_IMAGES);W.pixelStorei(U.UNPACK_ROW_LENGTH,h.width),W.pixelStorei(U.UNPACK_IMAGE_HEIGHT,h.height),W.pixelStorei(U.UNPACK_SKIP_PIXELS,l),W.pixelStorei(U.UNPACK_SKIP_ROWS,u),W.pixelStorei(U.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=mt.get(e),r=mt.get(t),h=mt.get(n.__renderTarget),g=mt.get(r.__renderTarget);W.bindFramebuffer(U.READ_FRAMEBUFFER,h.__webglFramebuffer),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,mt.get(e).__webglTexture,i,d+n),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,mt.get(t).__webglTexture,a,m+n)),U.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,U.DEPTH_BUFFER_BIT,U.NEAREST);W.bindFramebuffer(U.READ_FRAMEBUFFER,null),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||mt.has(e)){let n=mt.get(e),r=mt.get(t);W.bindFramebuffer(U.READ_FRAMEBUFFER,te),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,F);for(let e=0;e<c;e++)w?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,n.__webglTexture,i),T?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,r.__webglTexture,a),i===0?T?U.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):U.copyTexSubImage2D(v,a,f,p,l,u,o,s):U.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,U.COLOR_BUFFER_BIT,U.NEAREST);W.bindFramebuffer(U.READ_FRAMEBUFFER,null),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?U.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?U.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):U.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):U.texSubImage2D(U.TEXTURE_2D,a,f,p,o,s,g,_,h);W.pixelStorei(U.UNPACK_ROW_LENGTH,y),W.pixelStorei(U.UNPACK_IMAGE_HEIGHT,b),W.pixelStorei(U.UNPACK_SKIP_PIXELS,x),W.pixelStorei(U.UNPACK_SKIP_ROWS,S),W.pixelStorei(U.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&U.generateMipmap(v),W.unbindTexture()},this.initRenderTarget=function(e){mt.get(e).__webglFramebuffer===void 0&&ht.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ht.setTextureCube(e,0):e.isData3DTexture?ht.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ht.setTexture2DArray(e,0):ht.setTexture2D(e,0),W.unbindTexture()},this.resetState=function(){L=0,R=0,z=null,W.reset(),un.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return o}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}},pc=Math.PI/180,mc=.08,hc=[{id:`spineA`,parent:null,length:1.4,radius:.13,mass:.3},{id:`spineB`,parent:`spineA`,length:1.3,radius:.12,mass:.26},{id:`neck`,parent:`spineB`,length:1.4,radius:.09,mass:.05},{id:`skull`,parent:`neck`,length:.85,radius:.17,mass:.04},{id:`tailA`,parent:null,length:1.9,radius:.12,mass:.13},{id:`tailB`,parent:`tailA`,length:1.7,radius:.08,mass:.05},{id:`tailC`,parent:`tailB`,length:1.3,radius:.045,mass:.02},{id:`femur`,parent:null,attach:[0,.15],length:1.02,radius:.11,mass:.045,lateral:.34},{id:`tibia`,parent:`femur`,length:.89,radius:.08,mass:.015,lateral:.34},{id:`foot`,parent:`tibia`,length:.35,radius:.07,mass:.004,lateral:.34},{id:`toes`,parent:`foot`,length:.36,radius:.08,mass:.003,lateral:.34},{id:`humerus`,parent:`spineB`,attach:[-.1,.55],length:.85,radius:.08,mass:.006,lateral:.4},{id:`forearm`,parent:`humerus`,length:.54,radius:.065,mass:.003,lateral:.4},{id:`hand`,parent:`forearm`,length:.2,radius:.065,mass:.001,lateral:.4},{id:`fingers`,parent:`hand`,length:.2,radius:.065,mass:.001,lateral:.4}];function gc(e,t,n){let r=(e-(t-1)/2)*.28;return{spread:r,reach:n*(1-Math.abs(r)*.45)}}var _c={length:.3,radius:.06},vc={spineA:`spine`,spineB:`spine`,tailA:`tail`,tailB:`tail`,tailC:`tail`};function yc(e,t){let n=new Map,r=n=>(e[n]+(t[vc[n]]??0))*pc;for(let e of hc){let t=e.parent?n.get(e.parent):null,i=t?t.end:[0,0];if(e.attach){let[t,n]=e.attach,a=r(e.parent??`spineA`);i=[i[0]+t*Math.cos(a)+n*Math.sin(a),i[1]+t*Math.sin(a)-n*Math.cos(a)]}let a=r(e.id);n.set(e.id,{start:i,end:[i[0]+e.length*Math.cos(a),i[1]+e.length*Math.sin(a)]})}return n}function bc(e,t=[],n={},r=e){let i=yc(e,n),a=r===e?i:yc(r,n),o=1/0;for(let{start:e,end:t}of[...i.values(),...a.values()])o=Math.min(o,e[1],t[1]);let s=[];for(let e of hc)for(let t of e.lateral?[-1,1]:[0]){let{start:n,end:r}=(t===1?a:i).get(e.id),c=t*(e.lateral??0);s.push({id:e.id+(t===0?``:t<0?`L`:`R`),bone:e.id,radius:e.radius,length:e.length,mass:e.mass,start:[n[0],n[1]-o,c],end:[r[0],r[1]-o,c]})}return{segments:s,spikes:t.map(e=>tl(e,s))}}var xc={femur:`hip`,tibia:`hip`,foot:`hip`,toes:`hip`,humerus:`shoulder`,forearm:`shoulder`,hand:`shoulder`,fingers:`shoulder`},Sc={id:(e,t)=>t.startsWith(xc[e])?e+t.at(-1):`${e}@${t}`,at(e,t,n=0){let[r,i]=[[`femur`,`tibia`,`foot`,`toes`],[`humerus`,`forearm`,`hand`,`fingers`]],a=(t.startsWith(`hip`)?r:i)[n]+t.at(-1);return e.limbs&&e.segments.filter(e=>e.joint===t)[n]||e.segments.find(e=>e.id===a)}};function Cc({start:e,end:t,length:n,across:r}){let i=t.map((t,r)=>(t-e[r])/n),a=[r[1]*i[2]-r[2]*i[1],r[2]*i[0]-r[0]*i[2],r[0]*i[1]-r[1]*i[0]];return{along:i,dorsal:a,across:r,at:(t,n,o)=>e.map((e,s)=>e+i[s]*t+a[s]*n+r[s]*o)}}function wc({start:e,end:t,length:n}){let r=[(t[0]-e[0])/n,(t[1]-e[1])/n];return{along:r,dorsal:[-r[1],r[0]],at:(t,n,i)=>[e[0]+r[0]*t-r[1]*n,e[1]+r[1]*t+r[0]*n,i]}}var Tc={nose:{id:`spikeNose`,on:`skull`,along:.8,dorsal:.8,lean:.35},brow:{id:`spikeBrow`,on:`skull`,along:.22,dorsal:1,lean:.1},back:{id:`spikeBack`,on:`spineB`,along:.35,dorsal:2.4,lean:-.25},tailTip:{id:`spikeTail`,on:`tailC`,along:.97,dorsal:-1,lean:1,upright:-1},heel:{id:`spikeHeel`,on:`footL`,along:.12,dorsal:-.6,lean:-.35,upright:-1},thumbL:{id:`spikeL`,on:`handL`,along:.3,dorsal:0,lean:0,upright:.85,medial:1},thumbR:{id:`spikeR`,on:`handR`,along:.3,dorsal:0,lean:0,upright:.85,medial:-1}},Ec=Object.keys(Tc),el=Object.fromEntries(Ec.map(e=>[e,Tc[e].id]));function tl(e,t,n=null){let{id:r,on:i,along:a,dorsal:o,lean:s,upright:c=1,medial:l=0}=Tc[e],u=n?.[e],d=u?t.find(e=>e.joint===u&&i.startsWith(e.bone)):t.find(e=>e.id===i),f=u&&l?u.endsWith(`L`)?1:-1:l;if(d.across){let e=Cc(d),t=e.dorsal.map((t,n)=>t*c+e.along[n]*s+e.across[n]*f*.5);return{id:r,at:e.at(d.length*a,d.radius*o,f*d.radius*.6),direction:t}}let{along:p,dorsal:m,at:h}=wc(d),g=(d.end[2]-d.start[2])/d.length;return{id:r,at:h(d.length*a,d.radius*o,d.start[2]+g*d.length*a+f*d.radius*.6),direction:[m[0]*c+p[0]*s,m[1]*c+p[1]*s,g*s+f*.5]}}var nl=(e,t)=>({...e,spikes:t.map(t=>tl(t,e.segments,e.limbs))});function rl(e){return Object.fromEntries(hc.map(({id:t})=>{let{start:n,end:r}=(e.upright??e).segments.find(e=>e.bone===t);return[t,Math.atan2(r[1]-n[1],r[0]-n[0])/pc]}))}function il(e){let t=t=>e.segments.find(e=>e.id===t),n=e=>e.across?Cc(e):wc(e),r=n(t(`spineA`)),i=t(`spineB`),a=n(i),o=[],s=({across:e})=>e?{across:e}:null;for(let[n,c]of[[`L`,-1],[`R`,1]]){let l=Sc.at(e,`hip${n}`).start,u=Sc.at(e,`shoulder${n}`).start;o.push({id:`ilium${n}`,start:r.at(-.42,.06,c*.17),end:r.at(.5,.04,c*.2),widths:[.05,.17,.06]},{id:`sacrum${n}`,start:r.at(0,0,0),end:l,widths:[.07,.06,.11]},{id:`ischium${n}`,start:l,end:r.at(-.6,-.4,c*.08),widths:[.08,.03,.055]},{id:`pubis${n}`,start:l,end:r.at(.5,-.42,c*.14),widths:[.08,.045,.1]},{id:`scapula${n}`,start:a.at(i.length-.75,-.06,c*.3),end:u,widths:[.13,.055,.1]},{id:`coracoid${n}`,start:u,end:a.at(i.length-.1,-.64,c*.06),widths:[.1,.1,.05]}),o.slice(-6).forEach((e,n)=>Object.assign(e,s(n<4?t(`spineA`):i)))}return o}function al(e){let t=0,n=0,r=0,i=1/0,a=-1/0,o=new Set;for(let s of e.segments){t+=s.mass,n+=s.mass*(s.start[0]+s.end[0])/2,r+=s.mass*(s.start[1]+s.end[1])/2;for(let e of[s.start,s.end])e[1]>mc||(o.add(s.bone),i=Math.min(i,e[0]),a=Math.max(a,e[0]))}return n/=t,r/=t,{comX:n,comY:r,supportMin:i,supportMax:a,margin:Math.min(n-i,a-n),stable:n>=i&&n<=a,contacts:[...o]}}function ol(e){let t=t=>{let{start:n,end:r}=(e.upright??e).segments.find(e=>e.id===t);return Math.atan2(r[1]-n[1],r[0]-n[0])/pc},n=[t(`spineB`)+180,t(`spineA`)+180,t(`tailA`),t(`tailB`)],r={degrees:0,joint:null};return[`midback`,`hips`,`tail`].forEach((e,t)=>{let i=Math.abs((n[t+1]-n[t]+540)%360-180);i>r.degrees&&(r={degrees:i,joint:e})}),{...r,broken:r.degrees>20}}var sl=Math.PI/180,cl=Object.fromEntries(hc.map(e=>[e.id,e])),ll=[`hipL`,`hipR`,`shoulderL`,`shoulderR`],ul={hipL:`leg`,hipR:`leg`,shoulderL:`arm`,shoulderR:`arm`,heel:`hipL`,thumbL:`shoulderL`,thumbR:`shoulderR`},dl=e=>!e||Object.keys(ul).every(t=>e[t]===ul[t]),fl={leg:[`femur`,`tibia`,`foot`,`toes`],arm:[`humerus`,`forearm`,`hand`,`fingers`]},pl=[`spineA`,`spineB`,`neck`,`skull`,`tailA`,`tailB`,`tailC`],ml={hip:cl.femur.lateral,shoulder:cl.humerus.lateral},hl=e=>e.slice(0,-1),gl=e=>e.endsWith(`L`)?-1:1,_l={femur:296,tibia:250,foot:298,toes:0},vl={hip:{leg:_l,arm:{humerus:246,forearm:292,hand:275,fingers:0}},shoulder:{leg:_l,arm:{humerus:262,forearm:276,hand:275,fingers:0}}},yl={leg:{femur:350,tibia:192,foot:330,toes:0},arm:{humerus:200,forearm:320,hand:275,fingers:0}},bl={leg:e=>({femur:322+e*.4,tibia:232+e*.4,foot:285,toes:315}),arm:e=>({humerus:250+e*.4,forearm:310+e*.4,hand:305,fingers:290})},xl=35,Sl=(e,t)=>cl[e].length*Math.sin(t*sl),Cl=e=>-Object.entries(e).reduce((e,[t,n])=>e+Sl(t,n),0),wl=(e,t,n)=>Object.fromEntries(Object.keys(e).map(r=>[r,e[r]+(t[r]-e[r])*n]));function Tl(e,t,n){let r=Math.sign(e(t));if(r===Math.sign(e(n)))return Math.abs(e(t))<Math.abs(e(n))?t:n;for(let i=0;i<40;i++){let i=(t+n)/2;Math.sign(e(i))===r?t=i:n=i}return(t+n)/2}var El=(e,t,n)=>n>=Cl(t)-1e-9?t:wl(t,yl[e],Tl(r=>Cl(wl(t,yl[e],r))-n,0,1)),eu=(e,...t)=>t.reduce((e,[t,n])=>e.map((e,r)=>e+t[r]*n),e);function tu(e,t=[],{straight:n=!1}={}){let{limbs:r,trunk:i,reach:a,anchor:o,sag:s}=e,c=n?{hip:0,shoulder:0}:e.lean,l={spineA:c.hip,spineB:c.shoulder,neck:0,skull:0,tailA:c.hip*.6,tailB:c.hip*.3,tailC:0},u=new Map,d=(e,t,r,i,a,o={})=>{let{along:s,dorsal:c,across:l}=function(e,t){let[n,r]=[Math.cos(e*sl),Math.sin(e*sl)],[i,a]=[Math.cos(t*sl),Math.sin(t*sl)];return{along:[n,r*i,r*a],dorsal:[-r,n*i,n*a],across:[0,-a,i]}}(i,a),{length:d,radius:f,mass:p}=cl[t];return u.set(e,{id:e,bone:t,radius:f,length:d,mass:p,start:r,end:eu(r,[s,d]),...n?{}:{across:l},...o}),{along:s,dorsal:c,across:l}},f={};for(let e of pl){let{parent:t}=cl[e];f[e]=d(e,e,t?u.get(t).end:[0,0,0],i[e],l[e])}let p={hip:[`spineA`,[0,0,0],cl.femur.attach],shoulder:[`spineB`,u.get(`spineB`).end,cl.humerus.attach]};for(let e of ll){let[t,n,[i,o]]=p[hl(e)],l=f[t],m=eu(n,[l.along,i],[l.dorsal,-o],[l.across,gl(e)*ml[hl(e)]]);for(let t of fl[r[e]])d(Sc.id(t,e,r),t,m,a[e][t],c[hl(e)]-(s?.[e]??0),{joint:e}),m=u.get(Sc.id(t,e,r)).end}let m=[...u.values()],h=Math.min(...m.flatMap(e=>[e.start[1],e.end[1]])),g=o?o.z-m.find(e=>e.joint===o.joint&&e.bone===fl[r[o.joint]][2]).end[2]:0,_=([e,t,n])=>[e,t-h,n+g],v=hc.flatMap(({id:e})=>m.filter(t=>t.bone===e)).map(e=>({...e,start:_(e.start),end:_(e.end)})),y={segments:v,limbs:r,spikes:t.map(e=>tl(e,v,r))};if(n)return{...y,stance:{...e,lean:c}};let b=new Set(ll.filter(e=>Sc.at(y,e,3).start[1]<.08));return{...y,stance:{...e,down:b},upright:tu(e,t,{straight:!0})}}function nu(e,t,n){let[r,i]=[Cl(n[`${e}L`]),Cl(n[`${e}R`])],a=Math.atan(.38*Math.abs(r-i)/(2*ml[e]))/sl;return{short:Math.min(r,i),lean:a,way:r>i?1:-1}}var ru=e=>Object.fromEntries(ll.map(t=>[t,vl.hip[e[t]]])),iu=.05;function au(e,t,n){let r={},i=n;for(let[n,a]of[[`tailA`,.3],[`tailB`,.7],[`tailC`,1]]){let o=180+e+t*a;i+Sl(n,o)<0&&(o=180+Math.asin(Math.min(1,i/cl[n].length))/sl),r[n]=o,i=Math.max(0,i+Sl(n,o))}return r}function ou(e,t,n,r,i){let a={};for(let t of ll){let n=vl[hl(t)][e[t]],i=fl[e[t]][0];a[t]=t.startsWith(`hip`)?{...n,[i]:n[i]+r}:n}let o={},s=new Set,[c,l]=[e=>Math.cos(e*sl),e=>Math.sin(e*sl)],u=t-4,d=nu(`hip`,e,a),f=d.lean*(1-i),p=d.short*c(f)+ml.hip*l(f),m=i?p+(Cl(_l)-p)*i:p,h=(e,t,n,r,i)=>(r+(gl(e)===i?-1:1)*ml[t]*l(n))/c(n);for(let t of[`hipL`,`hipR`]){let n=h(t,`hip`,f,m,d.way);o[t]=El(e[t],a[t],n),n<=Cl(a[t])+1e-6&&s.add(t)}let g=m+cl.femur.attach[1]*c(t)*c(f),[_,v]=cl.humerus.attach,y=e=>g+cl.spineA.length*l(t)*c(f)+((cl.spineB.length+_)*l(u)-v*c(u))*c(e),b=nu(`shoulder`,e,ru(e)),x=(e,t,n)=>(y(e)+t*ml.shoulder*l(e))/c(e)-n,[S,C]=[1,-1].map(e=>Cl(a[`shoulder${e===b.way?`R`:`L`}`])),w=0;if(b.lean===0)w=x(0,0,S)>0?d.way*f:0;else if(x(0,-1,b.short)>0){let e=x(b.lean,-1,b.short)<0?Tl(e=>x(e,-1,b.short),0,b.lean):b.lean,[t,n]=[x(b.lean,-1,S),x(b.lean,1,C)],r=t<=0?0:Math.min(1,t/Math.max(1e-6,t-n));w=b.way*e*(1-r)+d.way*f*r}let[T,E]=[Math.abs(w),Math.sign(w)||1];for(let n of[`shoulderL`,`shoulderR`]){let r=h(n,`shoulder`,T,y(T),E),i=e[n],c=r<=Cl(a[n])+1e-9;c&&s.add(n),o[n]=c?El(i,a[n],r):bl[i](t)}return{limbs:e,reach:o,down:s,chestHeight:y(T),lean:{hip:d.way*f,shoulder:E*T},trunk:{spineA:t,spineB:u,neck:24+t*.7,skull:-14,...au(t,n,g)}}}var su={femur:357,tibia:181,foot:345,toes:0};function cu(e,{tilt:t,droop:n,spikeSockets:r=[],held:i=0}){let a=r=>ou(e,t,n,r,i),o=tu(a(0),r),s=o.stance.down.has(`shoulderL`)||o.stance.down.has(`shoulderR`);return i||s||al(o).contacts.some(e=>e.startsWith(`tail`))?o:tu(a(Tl(e=>{let t=tu(a(e),r),n=t.segments.filter(e=>e.joint?.startsWith(`hip`)&&(e.bone===`toes`||e.bone===`fingers`));return n.reduce((e,t)=>e+t.start[0]+t.end[0],0)/(2*n.length)-al(t).comX},-35,xl)),r)}function lu(e,t,n=45){let{short:r,lean:i}=nu(`shoulder`,e,ru(e)),a=Math.min(...[`L`,`R`].map(t=>Cl(vl.shoulder[e[`shoulder${t}`]])))-iu,o=Math.min(r,a)*Math.cos(i*sl)+ml.shoulder*Math.sin(i*sl),s=t;for(;s<n&&ou(e,s,0,0,!1).chestHeight<o;)s+=.5;return s}var uu=(e,t,n)=>(t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0]);function du(e,t=.08){let n=e.segments.flatMap(e=>[e.start,e.end]).filter(e=>e[1]<=t).map(([e,,t])=>[e,t]).sort((e,t)=>e[0]-t[0]||e[1]-t[1]),r=e=>{let t=[];for(let n of e){for(;t.length>1&&uu(t.at(-2),t.at(-1),n)<=1e-12;)t.pop();t.push(n)}return t.slice(0,-1)};return[...r(n),...r([...n].reverse())]}function fu(e){let[t,n,r]=[0,0,0];for(let i of e.segments)t+=i.mass,n+=i.mass*(i.start[0]+i.end[0])/2,r+=i.mass*(i.start[2]+i.end[2])/2;let i=[n/t,r/t],a=du(e),o={room:1/0,out:[0,0]};a.forEach((e,t)=>{let n=a[(t+1)%a.length],r=Math.hypot(n[0]-e[0],n[1]-e[1])||1,s=uu(e,n,i)/r;s<o.room&&(o={room:s,out:[(n[1]-e[1])/r,-(n[0]-e[0])/r]})});let s=a.length>2&&o.room>=0,c=Math.abs(o.out[1])>Math.abs(o.out[0]);return{com:i,outline:a,room:o.room,stable:s,falls:s?null:c?o.out[1]<0?`L`:`R`:`over`}}var pu={spine:{accepts:`torso`,needs:null},tailBase:{accepts:`tail`,needs:null},hipL:{accepts:`leg`,needs:null},hipR:{accepts:`leg`,needs:null},neckBase:{accepts:`head`,needs:`spine`},shoulderL:{accepts:`arm`,needs:`spine`},shoulderR:{accepts:`arm`,needs:`spine`},nose:{accepts:`spike`,needs:`neckBase`},brow:{accepts:`spike`,needs:`neckBase`},back:{accepts:`spike`,needs:`spine`},tailTip:{accepts:`spike`,needs:`tailBase`},heel:{accepts:`spike`,needs:`hipL`},thumbL:{accepts:`spike`,needs:`shoulderL`},thumbR:{accepts:`spike`,needs:`shoulderR`}},mu={torso:{kind:`torso`},head:{kind:`head`},tail:{kind:`tail`},legA:{kind:`leg`},legB:{kind:`leg`},armA:{kind:`arm`},armB:{kind:`arm`},spikeA:{kind:`spike`},spikeB:{kind:`spike`}},hu=Object.keys(pu).filter(e=>pu[e].accepts!==`spike`),gu=e=>e===`leg`||e===`arm`,_u=class e{#e=new Map;#t;#n={};constructor({anyLimb:e=!1}={}){this.#t=e}static mounted(){let t=new e;for(let e of Object.keys(mu))mu[e].kind!==`spike`&&t.place(e,t.openSockets(e)[0]);return t}get placements(){return Object.fromEntries(this.#e)}socketOf(e){for(let[t,n]of this.#e)if(n===e)return t;return null}openSockets(e){let t=mu[e];if(!t)throw Error(`Unknown piece: ${e}`);return this.socketOf(e)?[]:Object.keys(pu).filter(e=>{let{accepts:n}=pu[e],r=this.#r(e);return(n===t.kind||this.#t&&gu(n)&&gu(t.kind))&&r!==void 0&&!this.#e.has(e)&&(!r||this.#e.has(r))})}place(e,t){return this.openSockets(e).includes(t)?(this.#e.set(t,e),this.#t&&this.#i(t),!0):!1}#r(e){return this.#t&&e in ul&&!ll.includes(e)?this.#n[e]:pu[e].needs}#i(e){let t=mu[this.#e.get(e)].kind;if(t===`leg`&&(!this.#n.heel||e===`hipL`&&!this.#e.has(`heel`))&&(this.#n.heel=e),t!==`arm`)return;let[n,r]=e.endsWith(`L`)?[`thumbL`,`thumbR`]:[`thumbR`,`thumbL`];this.#n[this.#n[n]?r:n]=e}get limbs(){if(!this.#t)return null;let e={},t={leg:2,arm:2};for(let n of ll)this.#e.has(n)&&t[e[n]=mu[this.#e.get(n)].kind]--;for(let n of ll){if(e[n])continue;let r=ul[n];t[e[n]=t[r]?r:r===`leg`?`arm`:`leg`]--}let n={...this.#n};n.heel??=ll.find(t=>e[t]===`leg`);for(let t of ll.filter(t=>e[t]===`arm`&&n.thumbL!==t&&n.thumbR!==t)){let e=t.endsWith(`L`)?`thumbL`:`thumbR`;n[n[e]?e===`thumbL`?`thumbR`:`thumbL`:e]=t}let r={...e,...n};return dl(r)?null:r}get whole(){return hu.every(e=>this.#e.has(e))}carries(e){let t=this.socketOf(e);return!!t&&Object.keys(pu).some(e=>this.#r(e)===t&&this.#e.has(e))}remove(e){let t=this.socketOf(e);if(!t)return[];let n=[];for(let e of Object.keys(pu))this.#r(e)===t&&this.#e.has(e)&&n.push(...this.remove(this.#e.get(e)));this.#e.delete(t);for(let e of Object.keys(this.#n))this.#n[e]===t&&delete this.#n[e];return this.#t&&!this.#n.heel&&(this.#n.heel=ll.find(e=>mu[this.#e.get(e)]?.kind===`leg`)),[e,...n]}get spikeSockets(){return Ec.filter(e=>this.#e.has(e))}get complete(){return hu.every(e=>this.#e.has(e))&&this.spikeSockets.length>0}},vu={spineA:-5,spineB:-9,neck:-9,skull:-3,tailA:204,tailB:185,tailC:182,femur:335,tibia:205,foot:350,toes:0,humerus:186,forearm:354,hand:0,fingers:0},yu=-58,bu=(e,t)=>((t-e+180)%360+360)%360-180;function xu(e,t){let n=t*Math.PI/180,[r,i]=[Math.cos(n),Math.sin(n)],[a,,o]=e.segments.find(e=>e.id===`tailB`).start,s=([e,t,n])=>[a+(e-a)*r-(n-o)*i,t,o+(e-a)*i+(n-o)*r];return{...e,segments:e.segments.map(e=>e.id===`tailB`||e.id===`tailC`?{...e,start:s(e.start),end:s(e.end)}:e)}}function Su(e,t,{tailSnaps:n,side:r=null,lows:i=null}){if(e.stance)return sd(e,t,{tailSnaps:n,side:r,lows:i});let a=rl(e);return e=>{let r=bc(Object.fromEntries(hc.map(({id:t})=>[t,a[t]+bu(a[t],vu[t])*e])),t);return n?xu(r,yu*Math.min(1,e*1.8)):r}}var Cu=93,wu={spineA:2,spineB:-1,neck:-12,skull:-5,tailA:191,tailB:189,tailC:182},Tu={leg:{femur:303,tibia:242,foot:284,toes:312},arm:{humerus:254,forearm:298,hand:284,fingers:304}},Eu={upper:15,lower:-13},ed={sag:58,bend:40},td={hip:.867,shoulder:.145},nd=Math.PI/180,rd=(e,t)=>Object.fromEntries(t.map(t=>[t,e[t]])),id=(e,t,n)=>Math.min(n,Math.max(t,e));function ad(e){let t=Object.fromEntries(e.segments.map(e=>[e.id,Math.min(e.start[1],e.end[1])-e.radius])),n=ll.map(t=>e.segments.find(e=>e.joint===t));return{...t,spineA:Math.min(t.spineA,...n.map(e=>e.start[1]-e.radius))}}function od(e,t){let n={...wu},r=Object.fromEntries(ll.map(e=>[e,0])),i=0;for(let a=0;a<9;a++){let a=e(1,{trunk:n,sag:r}),o=t(a),s=e=>a.segments.find(t=>t.id===e);i=Math.min(o.spineA,o.spineB);let c=(...e)=>Math.min(...e.map(e=>o[e]??1/0))-i,l=(e,t,r)=>{let{start:i,end:a,length:o}=s(e),c=Math.max(.35,Math.hypot(a[0]-i[0],a[2]-i[2])/o),l=Math.asin(id(r/(o*c),-.3,.3))/nd;n[e]=id(n[e]+t*l,wu[e]-ed.bend,wu[e]+ed.bend)};l(`neck`,-1,c(`neck`,`skull`)),l(`skull`,-1,c(`skull`)-Math.max(0,c(`neck`,`skull`))),l(`tailA`,1,c(`tailB`,`tailC`)),l(`tailB`,1,c(`tailC`)-c(`tailB`,`tailC`));for(let e of ll){let[t,...n]=a.segments.filter(t=>t.joint===e),i=c(...n.map(e=>e.id)),o=Math.max(...n.map(e=>Math.hypot(e.end[1]-t.start[1],e.end[2]-t.start[2])));r[e]=id(r[e]+Math.asin(id(i/o,-.4,.4))/nd,-20,ed.sag)}}return{trunk:n,sag:r,low:i}}function sd(e,t,{tailSnaps:n,side:r,lows:i}){let{stance:a}=e,{limbs:o,trunk:s,reach:c,lean:l}=a,u=r===`R`?1:-1,d=r?{trunk:wu,lean:u*Cu}:{trunk:vu,lean:0};d.reach=Object.fromEntries(ll.map(e=>{let[t,n]=[e.slice(0,-1),o[e]];if(r){let t=e.endsWith(r)?Eu.lower:Eu.upper;return[e,Object.fromEntries(Object.entries(Tu[n]).map(([e,n])=>[e,n+t]))]}return[e,t===`hip`==(n===`leg`)?rd(vu,Object.keys(c[e])):function(e,t){let n=vl.hip[e];return t<Cl(yl[e])?{...yl[e],...e===`leg`?su:{}}:El(e,n,t)}(n,td[t])]}));let f=e.segments.filter(e=>e.joint===`hip${r}`)[2],p=r?{joint:`hip${r}`,z:f.end[2]}:void 0,m=(e,t,n)=>Object.fromEntries(Object.keys(e).map(r=>[r,e[r]+bu(e[r],t[r])*n])),h=(e,n=d)=>tu({limbs:o,anchor:p,side:r,trunk:m(s,n.trunk,e),reach:Object.fromEntries(ll.map(t=>[t,m(c[t],d.reach[t],e)])),lean:{hip:l.hip+(d.lean-l.hip)*e,shoulder:l.shoulder+(d.lean-l.shoulder)*e},sag:n.sag&&Object.fromEntries(ll.map(t=>[t,u*n.sag[t]*e**4]))},t);if(!r)return e=>n?xu(h(e),yu*Math.min(1,e*1.8)):h(e);let g=od(h,typeof i==`function`?i:ad);return e=>function(e,t){let n=([e,n,r])=>[e,n-t,r];return{...e,segments:e.segments.map(e=>({...e,start:n(e.start),end:n(e.end)})),spikes:e.spikes.map(e=>({...e,at:n(e.at)}))}}(h(e,g),g.low*e)}var cd={axis:[`tailC`,`tailB`,`tailA`,`spineA`,`spineB`,`neck`],hind:[`femur`,`tibia`,`foot`],fore:[`humerus`,`forearm`,`hand`]},ld={tailC:.3,tailB:.35,tailA:.4,spineA:.4,spineB:.4,femur:.17,tibia:.09,humerus:.13,forearm:.06},ud={modern:{blends:{hind:.22,fore:.17},haunch:[[.4,-.08,.06,.2],[.44,-.08,0,.17],.75,.22],grain:1,sections:{tailC:[[.3,.012,.118,.07],[.7,.012,.082,.05],[.99,.006,.034,.03]],tailB:[[.3,.004,.228,.138],[.8,.012,.158,.094]],tailA:[[.14,-.1,.5,.35,.1],[.45,-.055,.39,.255,.1],[.8,-.015,.295,.18]],spineA:[[0,-.12,.51,.4,.12],[.35,-.175,.545,.44,.16],[.7,-.325,.675,.525,.16]],spineB:[[0,-.385,.715,.565,.14],[.35,-.345,.665,.525,.1],[.72,-.265,.575,.43,.04]],neck:[[.04,-.18,.49,.33],[.3,-.11,.36,.225],[.6,-.06,.27,.17],[.92,-.03,.215,.15]],femur:[[-.08,-.03,.2,.1,0,-.06],[.2,-.01,.33,.2,0,.035],[.4,0,.305,.2,0,.05],[.7,.01,.215,.155,0,.025],[.96,.02,.155,.128]],tibia:[[.2,-.05,.168,.128],[.5,-.032,.124,.1],[.8,-.008,.1,.09]],foot:[[.08,.012,.094,.09],[.5,.004,.094,.1],[.95,.01,.094,.118]],humerus:[[-.06,.02,.27,.15,0,.02],[.3,.01,.225,.15,0,.03],[.7,-.01,.158,.122,0,.01],[.98,-.03,.132,.108]],forearm:[[.3,.005,.126,.104],[.75,0,.1,.09]],hand:[[.15,-.012,.086,.09,0,.018],[.9,.002,.084,.102,0,.004]]},muscles:[[`femur`,[-.04,.05,-.05],[.74,.1,.05],.22,.11,.6,.18],[`femur`,[.02,-.12,-.07],[.62,-.14,.03],.2,.11,.7,.2],[`tibia`,[.02,-.1,.01],[.52,-.08,.005],.13,.065,.8,.05],[`tailA`,[-.16,-.17,.18],[.75,-.08,.07],.36,.13,.75,.22],[`humerus`,[-.22,.02,.02],[.45,.08,.03],.22,.1,.6,.14],[`humerus`,[-.05,-.14,.01],[.82,-.08,0],.18,.085,.65,.06],[`forearm`,[.02,.035,.012],[.6,.02,0],.115,.07,.85,.04],[`spineB`,[.42,.02,.27],[.88,-.32,.36],.27,.27,.55,.2],[`spineB`,[.55,-.62,.15],[1,-.46,.2],.24,.2,.8,.14],[`neck`,[0,.04,.12],[.95,-.02,.06],.25,.11,.75,.08],[`neck`,[.05,-.25,.1],[.9,-.13,.05],.19,.1,.8,.08]],head:{upper:[[-.04,0,.165,.135],[.12,.022,.178,.156],[.28,.026,.17,.15],[.42,.028,.15,.13],[.57,.028,.136,.107],[.71,.024,.124,.09],[.81,.012,.117,.08],[.88,0,.107,.072],[.94,-.03,.079,.058],[.98,-.06,.051,.05],[1.008,-.084,.029,.045]],bill:{upper:[[.996,-.092,.042,.026],[.88,-.078,.05,.028]],lower:[[.95,-.146,.031,.024],[.84,-.15,.04,.024]]},lower:[[.04,-.12,.088,.125],[.2,-.138,.082,.142],[.35,-.145,.072,.128],[.5,-.152,.063,.11],[.65,-.154,.058,.094],[.78,-.155,.052,.08],[.88,-.152,.044,.064],[.94,-.147,.034,.045]],pads:[[[.1,-.06,.075],[.5,-.075,.058],.082,.06,1,.06],[[.45,-.065,.06],[.93,-.055,.044],.062,.046,1,.03],[[.19,.15,.1],[.42,.135,.092],.032,.02,1,.035],[[.78,.045,.042],[.88,.035,.044],.042,.034,1,.035]],throat:[[.7,-.14],[.12,-.14],.155,.1,.8,.09],lips:.01,mouthFrom:.5},eye:{along:.325,up:.068,radius:.043},nostril:{along:.895,up:.034,radius:.027},toes:{pad:[[-.14,.03,.09,.07],[.3,.014,.08,.06],[.62,.002,.062,.054],[.82,-.004,.05,.05]],claw:[[.72,0,.049,.046],[.96,-.006,.043,.043],[1.18,-.02,.022,.03]],splay:.03},fingers:{pad:[[-.1,0,.076,.045],[.3,.008,.074,.043],[.7,0,.058,.037]],claw:[[.6,0,.053,.0365],[.95,-.006,.046,.0345],[1.22,-.016,.024,.027]],splay:.004},mitten:[[-.12,-.002,.078,.102],[.2,.008,.08,.11],[.6,0,.06,.104]]},statue:{blends:{hind:.26,fore:.2},haunch:[[.42,-.14,.12,.33],[.46,-.06,.06,.27],.85,.28],grain:1.24,sections:{tailC:[[.3,0,.135,.105],[.7,.008,.094,.078],[.99,.006,.042,.042]],tailB:[[.08,-.03,.31,.25],[.35,-.01,.27,.215],[.8,0,.195,.155]],tailA:[[.16,-.24,.65,.56,.1],[.45,-.15,.51,.42,.1],[.8,-.07,.39,.31]],spineA:[[0,-.35,.755,.72,.14],[.4,-.47,.85,.89,.2],[.8,-.57,.925,1,.22]],spineB:[[.1,-.595,.925,1.02,.2],[.5,-.535,.86,.93,.14],[.85,-.43,.76,.76,.1]],neck:[[.12,-.34,.67,.57,.1],[.38,-.26,.54,.43,.14],[.65,-.2,.43,.335,.14],[.92,-.12,.315,.25,.1]],femur:[[-.08,0,.26,.16,0,-.04],[.3,0,.4,.3,0,.11],[.7,0,.35,.285,0,.13],[1,.02,.305,.265,0,.12]],tibia:[[.35,0,.265,.25,0,.1],[.75,.06,.205,.225,0,.08]],foot:[[.1,.07,.165,.215,0,.06],[.6,.04,.19,.225,0,.05],[1,0,.18,.21,0,.04]],humerus:[[-.08,.02,.44,.28,0,.12],[.35,0,.36,.28,0,.16],[.75,-.01,.3,.255,0,.16],[1,-.03,.275,.24,0,.15]],forearm:[[.4,0,.24,.215,0,.13],[.8,-.01,.2,.195,0,.125]],hand:[[.2,-.05,.16,.185,0,.115],[.9,-.03,.145,.185,0,.08]]},muscles:[[`foot`,[.62,-.05,.05],[.9,-.13,.03],.15,.15,1.15,.1],[`spineB`,[.3,-.2,.5],[.95,-.5,.42],.36,.34,.8,.16],[`neck`,[.2,-.62,0],[.8,-.36,0],.2,.16,.5,.12],[`tailA`,[-.16,-.27,.3],[.75,-.12,.12],.5,.22,.95,.26]],head:{upper:[[-.06,-.01,.2,.18],[.12,.01,.205,.2],[.28,.018,.2,.19],[.45,.018,.176,.16],[.62,.016,.155,.136],[.8,.008,.136,.118],[.9,-.014,.111,.096],[.965,-.046,.074,.076],[1.008,-.072,.044,.062]],bill:{upper:[[.995,-.079,.062,.034],[.86,-.066,.076,.036]],lower:[[.975,-.132,.046,.03],[.84,-.146,.062,.03]]},lower:[[0,-.15,.115,.165],[.2,-.17,.105,.18],[.42,-.172,.086,.158],[.62,-.168,.07,.132],[.8,-.153,.062,.11],[.91,-.138,.052,.088],[.965,-.131,.042,.064]],pads:[[[.02,-.09,.12],[.36,-.08,.08],.105,.08,1,.06],[[.36,-.08,.082],[.95,-.055,.045],.072,.055,1,.03],[[.2,.17,.115],[.46,.145,.105],.05,.028,1,.03]],throat:[[.6,-.3],[.2,-.2],.2,.14,.8,.12],lips:.015,mouthFrom:.3},eye:{along:.325,up:.07,radius:.05},nostril:{along:.9,up:.04,radius:.027},toes:{pad:[[-.2,.03,.14,.09],[.4,.015,.115,.086],[.8,-.005,.082,.078]],claw:[[.72,-.005,.075,.062],[1.02,-.015,.06,.054],[1.24,-.03,.03,.036]],splay:.05},fingers:{pad:[[-.12,-.012,.088,.07],[.3,-.004,.086,.07],[.8,0,.072,.064]],claw:[[.6,0,.068,.05],[1.1,-.01,.055,.045],[1.45,-.028,.028,.03]],splay:.045},crest:{from:1.2,to:8.3,height:.075,width:.08,pitch:.22},lying:{hind:.55,fore:.8,joints:{femur:[[0,-.02,.2],[.12,.16,.62]],tibia:[[.12,.16,.62],[.42,.1,.72]],foot:[[.42,.1,.72],[.5,.1,.78]],toes:[[.5,.1,.78],[.5,.06,.8]],humerus:[[.02,.44,.14],[.18,.24,.56]],forearm:[[.18,.24,.56],[.4,.12,.7]],hand:[[.4,.12,.7],[.44,.08,.74]],fingers:[[.44,.08,.74],[.44,.05,.78]]},folds:[[`spineB`,[.5,.2,.06],[.4,.02,.12],[.24,-.2,.16],[.1,-.5,.17],[.02,-.78,.15]],[`spineA`,[.66,.14,.07],[.76,-.12,.15],[.86,-.42,.17],[.92,-.75,.15]]]}},upright:{blends:{hind:.2,fore:.1},haunch:[[.34,-.06,.06,.18],[.42,-.07,0,.15],.75,.2],grain:1.02,sections:{tailC:[[.3,.01,.105,.07],[.7,.01,.076,.05],[.99,.006,.033,.03]],tailB:[[.08,0,.27,.19],[.3,.005,.228,.155],[.8,.012,.155,.096]],tailA:[[.16,-.06,.46,.36],[.45,-.03,.375,.275],[.8,0,.3,.2]],spineA:[[0,-.12,.5,.38,.1],[.35,-.24,.62,.44,.2],[.7,-.33,.71,.49,.2]],spineB:[[0,-.365,.69,.495,.14],[.35,-.32,.635,.46,.08],[.72,-.25,.56,.395,0]],neck:[[.03,-.13,.41,.28],[.24,-.055,.265,.185],[.5,-.012,.182,.138],[.78,0,.152,.12],[.95,-.01,.155,.122]],femur:[[-.08,-.02,.22,.1,0,-.06],[.2,0,.35,.18,0,0],[.4,.01,.32,.18],[.7,.02,.21,.14],[.96,.02,.142,.115]],tibia:[[.22,-.045,.15,.112],[.5,-.03,.106,.09],[.8,-.006,.094,.09]],foot:[[.08,.008,.09,.09],[.5,0,.084,.084],[.95,.01,.088,.102]],humerus:[[-.06,.02,.2,.115],[.3,.01,.16,.108],[.7,-.005,.112,.09],[.98,-.02,.1,.086]],forearm:[[.3,0,.094,.078],[.75,0,.076,.07]],hand:[[.15,-.006,.078,.078,0,.006],[.9,0,.07,.086]]},muscles:[[`femur`,[-.04,.06,-.06],[.72,.11,.03],.22,.09,.6,.16],[`femur`,[.02,-.12,-.07],[.62,-.13,.02],.2,.09,.65,.16],[`tibia`,[.02,-.09,.01],[.5,-.07,.005],.11,.05,.8,.05],[`tailA`,[-.14,-.15,.18],[.75,-.05,.07],.32,.12,.78,.18],[`humerus`,[-.2,.05,.01],[.4,.05,.02],.15,.07,.6,.07],[`humerus`,[-.05,-.1,0],[.75,-.05,0],.13,.06,.65,.05],[`spineB`,[.42,0,.26],[.9,-.36,.34],.21,.19,.5,.12],[`spineB`,[.6,-.6,.12],[1,-.46,.16],.2,.17,.8,.12],[`neck`,[0,.03,.1],[.9,0,.045],.19,.075,.75,.06]],head:{upper:[[-.04,0,.155,.125],[.12,.02,.174,.147],[.28,.026,.165,.14],[.42,.026,.147,.12],[.57,.026,.132,.098],[.71,.022,.12,.082],[.81,.01,.113,.073],[.88,-.002,.103,.066],[.94,-.032,.075,.054],[.98,-.061,.049,.046],[1.008,-.084,.028,.041]],bill:{upper:[[.996,-.092,.037,.024],[.88,-.078,.045,.027]],lower:[[.95,-.145,.028,.022],[.84,-.149,.036,.022]]},lower:[[.04,-.12,.083,.12],[.2,-.136,.077,.136],[.35,-.144,.068,.122],[.5,-.15,.06,.104],[.65,-.153,.055,.088],[.78,-.154,.049,.074],[.88,-.151,.041,.058],[.94,-.146,.031,.041]],pads:[[[.1,-.06,.07],[.5,-.075,.054],.076,.055,1,.05],[[.45,-.065,.055],[.93,-.055,.04],.056,.045,1,.025],[[.19,.152,.098],[.42,.135,.088],.032,.018,1,.03],[[.78,.04,.036],[.88,.03,.038],.04,.032,1,.035]],throat:[[.86,-.05],[.1,-.1],.13,.1,.85,.07],lips:.01,mouthFrom:.42},eye:{along:.325,up:.068,radius:.043},nostril:{along:.895,up:.031,radius:.025},toes:{pad:[[-.12,.02,.082,.064],[.3,.012,.07,.053],[.62,.002,.056,.05],[.8,-.002,.046,.045]],claw:[[.7,0,.046,.044],[.96,-.004,.04,.041],[1.28,-.022,.012,.014]],splay:.024},fingers:{pad:[[-.12,.004,.062,.04],[.25,.005,.046,.034],[.8,0,.034,.033]],claw:[[.75,0,.032,.032],[.97,-.002,.031,.031],[1.35,-.02,.01,.011]],splay:.012}}},dd=.09,fd=-.04,pd=-.09,md=.03,hd={hind:.42,fore:.5,rounding:[.75,.26],buried:[.005,.1],rounds:3,looks:3,angles:[0,.7],spread:10},gd=.028,_d=.036,vd=.016;function yd(e,t,{ra:n,rb:r,wa:i=1,wb:a=i,pa:o=0,pb:s=o,qa:c=0,qb:l=c,sa:u=0,sb:d=u,flip:f=1}){let[p,m,h]=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],g=Math.hypot(p,m)||1;return{ax:e[0],ay:e[1],az:e[2],ex:p,ey:m,ez:h,inverse:1/(p*p+m*m+h*h||1),ux:-m/g*f,uy:p/g*f,ra:n,dr:r-n,wa:i,dw:a-i,pa:o,dp:s-o,heavy:o!==0||s!==0,qa:c,dq:l-c,sa:u,ds:d-u,size:Math.max(n*Math.max(1,i),r*Math.max(1,a))}}function bd(e,t){let n=e.slice(1).map((t,n)=>Math.hypot(t[0]-e[n][0],t[1]-e[n][1],t[2]-e[n][2])||1e-6),r=(t,r)=>(e[t+1][r]-e[t][r])/n[t],i=(t,i)=>t===0?r(0,i):t===e.length-1?r(t-1,i):(r(t-1,i)*n[t]+r(t,i)*n[t-1])/(n[t]+n[t-1]),a=[e[0]];for(let r=0;r<n.length;r++){let o=Math.max(1,Math.ceil(n[r]/t));for(let t=1;t<=o;t++){let s=t/o,[c,l]=[s*s,s*s*s];a.push(e[r].map((t,a)=>(2*l-3*c+1)*t+(l-2*c+s)*n[r]*i(r,a)+(3*c-2*l)*e[r+1][a]+(l-c)*n[r]*i(r+1,a)))}}return a}var xd=e=>e<=0?0:e>=1?1:e*e*(3-2*e),Sd=e=>Math.sign(e.start[2]);function Cd(e,t,n,r=0){let[i,a]=[(e.end[0]-e.start[0])/e.length,(e.end[1]-e.start[1])/e.length],o=e.bone.startsWith(`tail`)?-1:1,s=t*e.length;return[e.start[0]+i*s-a*n*o,e.start[1]+a*s+i*n*o,e.start[2]+(e.end[2]-e.start[2])*t+r*(Sd(e)||1)]}function wd(e,t,n){let r=[],i=[],a=0;e.forEach(({segment:n},o)=>{let s=n.bone.startsWith(`tail`),c=s?[...t[n.bone]].reverse():t[n.bone];for(let[e,t,i,o,l=0,u=0]of c)r.push([...Cd(n,e,t,u),i,o,l,a+(s?1-e:e)*n.length]);a+=n.length,o<e.length-1&&i.push([a,ld[n.bone]??.1])});let o=bd(r,.11),s=e=>i.reduce((t,[n,r])=>t+xd((e-n)/(2*r)+.5),0);return{pieces:o.slice(1).map((e,t)=>{let n=o[t];return yd(n,e,{ra:n[3],rb:e[3],wa:n[4]/n[3],wb:e[4]/e[3],pa:n[5],pb:e[5],sa:n[6],sb:e[6],qa:s(n[6]),qb:s(e[6])})}),blend:n,segments:e.map(e=>e.index)}}function Td(e,t,n,r,i={}){let a=bd(n.map(([t,n,r,i,a=0,o=0])=>[...Cd(e,t,n,o),r,i,a]),.07);return{pieces:a.slice(1).map((e,t)=>yd(a[t],e,{ra:a[t][3],rb:e[3],wa:a[t][4]/a[t][3],wb:e[4]/e[3],pa:a[t][5],pb:e[5]})),blend:r,segments:[t],...i}}var Ed=(e,t,n,r,i,a,o,s)=>({pieces:[yd(t,n,{ra:r,rb:i,wa:a})],blend:o,segments:[e],...s});function ef(e,t,{pad:n,claw:r,splay:i}){let[a,o]=[(e.end[0]-e.start[0])/e.length,(e.end[1]-e.start[1])/e.length];return[0,1,2].flatMap(s=>{let{spread:c,reach:l}=gc(s,3,e.length),u=([t,n,r,s])=>{let u=l*t*Math.cos(c),d=Math.sign(c)*i*xd(t*2)*(1-.8*xd((t-.6)*2.5)),f=e.start[2]+(e.end[2]-e.start[2])*u/e.length+c*e.radius*1.4+l*t*Math.sin(c)+d;return[e.start[0]+a*u-o*n,e.start[1]+o*u+a*n,f,r,s]},d=(e,n,r)=>{let i=bd(e.map(u),.1);return{pieces:i.slice(1).map((e,t)=>yd(i[t],e,{ra:i[t][3],rb:e[3],wa:i[t][4]/i[t][3],wb:e[4]/e[3]})),blend:n,segments:[t],...r}};return[d(n,.018),d(r,.006,{claw:!0})]})}function tf(e,t,n,r,i=.4){let[a,o]=[0,i];for(let i=0;i<22;i++){let i=(a+o)/2,[s,c,l]=Cd(t,n,r,i);pf(e,s,c,l)<0?a=i:o=i}return a}function nf(e,t,n,r,i){let{head:a,eye:o,nostril:s}=i,c=[Td(e,t,a.upper,dd)],l=e=>[e(-1),e(1)],u=([[n,r,i,a],[o,s,c,u]],d,f)=>[Ed(t,Cd(e,n,r,-i),Cd(e,n,r,i),a,a,1,d,f),...l(l=>Ed(t,Cd(e,n,r,i*l),Cd(e,o,s,c*l),a,u,1,d,f))];c.push(...u(a.bill.upper,.03)),c.push(Td(e,t,a.lower,a.lips,{jaw:!0}),...u(a.bill.lower,a.lips,{jaw:!0}));for(let[n,r,i,o,s,u]of a.pads)c.push(...l(a=>Ed(t,Cd(e,n[0],n[1],n[2]*a),Cd(e,r[0],r[1],r[2]*a),i,o,s,u)));let[d,f,p,m,h,g]=a.throat,_=Ed(r,Cd(n,...d),Cd(e,...f),p,m,h,g);Object.assign(_.pieces[0],{dq:1}),c.push({..._,segments:[r,t]});let v=tf(c,e,o.along,o.up)-o.radius*.95;c.push(...l(n=>Ed(t,Cd(e,o.along-.02,o.up,v*n),Cd(e,o.along+.02,o.up,v*n),o.radius*1.42,o.radius*1.42,1,.05)));let y=tf(c,e,s.along,s.up)+s.radius*.3;return c.push(...l(n=>Ed(t,Cd(e,s.along-s.radius*.7,s.up-s.radius*.4,y*n),Cd(e,s.along+s.radius*.7,s.up+s.radius*.4,y*n),s.radius,s.radius,1,.012,{cut:!0}))),c}var rf=({limbs:e},t)=>e?[`hip`,`shoulder`].map(e=>e+(t<0?`L`:`R`)).map(t=>[...e[t]===`leg`?[`hind`,`toes`]:[`fore`,`fingers`],t]):[[`hind`,`toes`],[`fore`,`fingers`]];function af(e,t=`modern`,{lying:n=!1}={}){let r=ud[t],{hind:i,fore:a}={...hd,...r.lying},o=e=>n?cd.fore.includes(e)?a:cd.hind.includes(e)?i:1:1,s=e.segments.map((e,t)=>({segment:e,index:t})),c=(e,t=0,n=null)=>s.find(({segment:r})=>r.bone===e&&(n?r.joint===n:Sd(r)===t)),l=(e,t,n)=>r.muscles.filter(([t])=>t===e).flatMap(([,r,i,a,s,l,u])=>{let{segment:d,index:f}=c(e,t,n);return(t||!r[2]&&!i[2]?[1]:[-1,1]).map(t=>Ed(f,Cd(d,r[0],r[1],r[2]*t),Cd(d,i[0],i[1],i[2]*t),a,s,l,u*o(e)))}),u=[{...wd(cd.axis.map(e=>c(e)),r.sections,0),bed:pd}],d=[];for(let e of cd.axis)u.push(...l(e,0));if(r.crest&&(u[0].crest=r.crest),n&&r.lying){let e=[...u];for(let[t,...n]of r.lying.folds){let{segment:r,index:i}=c(t),a=n.map(([t,n,i])=>[t,n,i,i,0,tf(e,r,t,n,1.6)+i*.45]);for(let e of[-1,1])u.push(Td(r,i,a.map(t=>[...t.slice(0,5),t[5]*e]),.12,{cut:!0}))}}for(let t of[-1,1])for(let[n,i,a]of rf(e,t)){u.push(wd(cd[n].map(e=>c(e,t,a)),r.sections,r.blends[n]*o(cd[n][0])));for(let e of cd[n])u.push(...l(e,t,a));if(n===`hind`&&!a?.startsWith(`shoulder`)){let[e,n,i,s]=r.haunch,[l,d]=[c(`tailA`),c(`femur`,t,a)],f=Ed(l.index,Cd(l.segment,e[0],e[1],e[2]*t),Cd(d.segment,...n),e[3],n[3],i,s*o(`femur`),{segments:[l.index,d.index]});f.pieces[0].dq=1,u.push(f)}let{segment:e,index:s}=c(i,t,a);i===`fingers`&&r.mitten&&d.push(Td(e,s,r.mitten,.03)),d.push(...ef(e,s,r[i]))}let f=c(`skull`),p=c(`neck`);u.push(...nf(f.segment,f.index,p.segment,p.index,r));for(let t of sf(e))u.push(...lf(t,s));if(n)for(let e of u)e.lying=!0;return[...u,...d]}var of=e=>e.bone.startsWith(`spike`);function sf(e){let t=e.segments.filter(of).map(e=>({id:e.id,at:e.start,direction:e.end.map((t,n)=>t-e.start[n])}));return(t.length?t:e.spikes??[]).map(({id:e,at:t,direction:n})=>{let r=Math.hypot(...n);return{id:e,at:t,direction:n.map(e=>e/r)}})}function cf({at:e},t){let n=null;return t.forEach((t,r)=>{if(of(t))return;let i=Math.min(1,Math.max(0,e.reduce((e,n,r)=>e+(n-t.start[r])*(t.end[r]-t.start[r]),0)/t.length**2)),a=Math.hypot(...e.map((e,n)=>e-t.start[n]-(t.end[n]-t.start[n])*i))-t.radius;(!n||a<n.d)&&(n={d:a,index:r})}),n.index}function lf({at:e,direction:t},n){let r=n=>e.map((e,r)=>e+t[r]*n),i=cf({at:e},n.map(e=>e.segment)),a=(e,n)=>({x:e*t[0],y:e*t[1],z:e*t[2],c:e*r(n).reduce((e,n,r)=>e+n*t[r],0)}),o=_c.radius,s=o*(n.find(e=>e.index===i).segment.radius<o?1.05:1.62);return[Ed(i,r(gd),r(_c.length),o*1.75,o*3.3,1,.045,{cut:!0,plane:a(-1,gd)}),Ed(i,r(-.05),r(_d),s,o*1.24,1,.035,{plane:a(1,_d)})]}var uf=0;function df(e,t,n,r){let i=t-e.ax,a=n-e.ay,o=r-e.az,s=(i*e.ex+a*e.ey+o*e.ez)*e.inverse;uf=s=s<0?0:s>1?1:s;let c=i-e.ex*s,l=a-e.ey*s,u=e.ra+e.dr*s,d=e.wa+e.dw*s;if(e.heavy){let t=(c*e.ux+l*e.uy)/u;d*=1-(e.pa+e.dp*s)*(t<-1?-1:t>1?1:t)}let f=(o-e.ez*s)/d,p=c*c+l*l,m=Math.sqrt(p+f*f);return m<1e-6?d<1?-u*d:-u:(m-u)*m/Math.sqrt(p+f*f/(d*d))}function ff(e,t,n,r){let{pieces:i,crest:a}=e,o=1/0,s=0,c=0;for(let e=0;e<i.length;e++){let a=i[e],l=df(a,t,n,r);l<o&&(o=l,c=a.ra+a.dr*uf,s=(t-a.ax)*a.ux+(n-a.ay)*a.uy>0?a.sa+a.ds*uf:-1)}if(a&&s>a.from&&s<a.to&&r<a.width&&r>-a.width){let e=Math.abs((s/a.pitch%1+1)%1-.5)*2,t=Math.min(1,(s-a.from)*2,(a.to-s)*2);o-=a.height*t*(.35+.65*Math.sqrt(1-e))*(1-(r/a.width)**2)**2}if(e.plane){let{x:i,y:a,z:s,c}=e.plane,l=i*t+a*n+s*r-c,u=vd-Math.abs(o-l);o=(o>l?o:l)+(u>0?u*u*.25/vd:0)}let l=(e.bed??fd)-n,u=e.lying?Math.min(hd.rounding[1],c*hd.rounding[0]):md,d=u-Math.abs(o-l);return(o>l?o:l)+(d>0?d*d*.25/u:0)}function pf(e,t,n,r){let i=1/0;for(let a=0;a<e.length;a++){let o=e[a],s=ff(o,t,n,r),{blend:c}=o;if(o.cut){let e=i+s,t=e<0?c+e:c-e;i=(i>-s?i:-s)+(t>0?t*t*.25/c:0)}else if(i===1/0)i=s;else{let e=i<s?c-s+i:c-i+s;i=(i<s?i:s)-(e>0?e*e*.25/c:0)}}return i}var mf=1.2;function hf(e,t,n,r,i,a){let o=i*mf,s=1/0,c=[];for(let{pieces:i,cut:a}of e)for(let e of i){let i=df(e,t,n,r);!a&&i<s&&(s=i),c.push(i)}let l=[],u=0;for(let t of e){let e=Math.min(s+o,a)+o+t.blend+(t.crest?.height??0),n=[];for(let r of t.pieces)c[u++]<e&&n.push(r);n.length&&l.push(n.length===t.pieces.length?t:{...t,pieces:n})}return l}function gf(e,t=`modern`){let{eye:n,nostril:r,head:i}=ud[t],a=e.segments.find(e=>e.bone===`skull`),[o,s,c]=Cd(a,.5,0),l=hf(af(e,t).filter(e=>!e.cut),o,s,c,.6,.6),u=l.filter(e=>e.jaw),d=l.filter(e=>!e.jaw),f=[];for(let e=i.mouthFrom;e<1;e+=.06){let[t,n]=[-.02,-.2];for(let r=0;r<18;r++){let r=(t+n)/2,[i,o,s]=Cd(a,e,r,tf(l,a,e,r));pf(d,i,o,s)<pf(u,i,o,s)?t=r:n=r}f.push([e,t])}let[p,m,h]=Cd(a,n.along,n.up,.15),g=hf(l,p,m,h,.2,.4);return{...n,out:tf(l,a,n.along,n.up),skin:_f(g,a,n),nostril:r,lips:f}}function _f(e,t,{along:n,up:r,radius:i}){let a=i*4.4/8,o=Array.from({length:81},(o,s)=>tf(e,t,n+(s%9*a-i*2.2)/t.length,r+Math.floor(s/9)*a-i*2.2)),s=(e,t,n,r,i)=>t+.5*i*(n-e+i*(2*e-5*t+4*n-r+i*(3*(t-n)+r-e)));return(e,t)=>{let[n,r]=[e,t].map(e=>Math.min(7.9990000000000006,Math.max(0,(e+i*2.2)/a))),[c,l]=[Math.floor(n),Math.floor(r)],u=(e,t)=>o[Math.min(8,Math.max(0,c+e))+9*Math.min(8,Math.max(0,l+t))],[d,f,p,m]=[-1,0,1,2].map(e=>s(u(-1,e),u(0,e),u(1,e),u(2,e),n-c));return s(d,f,p,m,r-l)}}function vf(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new vt;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=yf(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=yf(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function yf(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?z:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ct(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var bf=new Float64Array(1),xf=new Int32Array(bf.buffer);function Sf(e,t=1e-4){t=Math.max(t,2**-52);let n=e.getIndex(),r=Object.values(e.attributes),i=0;for(let e of r)i+=e.itemSize;let a=r.length>0?r[0].count:0,o=n?n.count:a,s=t*.5,c=10**Math.log10(1/t),l=s*c,u=new Float64Array(a*i),d=0;for(let e of r){let t=e.itemSize;for(let n=0;n<a;n++)for(let r=0;r<t;r++){let t=Math.trunc(e.getComponent(n,r)*c+l)+0;u[n*i+d+r]=t===t?t:.5}d+=t}let f=1;for(;f<a*2;)f<<=1;let p=f-1,m=new Uint32Array(f).fill(0xffffffff),h=new Uint32Array(a).fill(0xffffffff),g=new Uint32Array(a),_=new Uint32Array(o),v=0;for(let e=0;e<o;e++){let t=n?n.getX(e):e,r=h[t];if(r===0xffffffff){let e=t*i,n=-0x7ee3623b;for(let t=0;t<i;t++)bf[0]=u[e+t],n^=xf[0]^xf[1],n=Math.imul(n,0x9e3779b1),n^=n>>>16;n=Math.imul(n,0x85ebca6b),n^=n>>>13,n=Math.imul(n,0xc2b2ae35),n^=n>>>16;let a=n&p;for(;;){let n=m[a];if(n===0xffffffff){g[v]=t,r=v++,m[a]=t;break}let o=n*i,s=!0;for(let t=0;t<i;t++)if(u[o+t]!==u[e+t]){s=!1;break}if(s){r=h[n];break}a=a+1&p}h[t]=r}_[e]=r}let y=g.subarray(0,v),b=new Map,x=e.clone();for(let t in e.attributes)x.setAttribute(t,wf(e.attributes[t],y,b));for(let t in e.morphAttributes)x.morphAttributes[t]=e.morphAttributes[t].map(e=>wf(e,y,b));return x.setIndex(v>65535?new U(_.buffer,1):new ye(_,1)),x}function Cf(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function wf(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];(o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute)).setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}function Tf(e,t){let n=new Uint32Array(t+1);for(let t=0;t<e.length;t++)n[e[t]+1]++;for(let e=0;e<t;e++)n[e+1]+=n[e];let r=new Uint32Array(e.length),i=n.slice();for(let t=0;t<e.length;t++)r[i[e[t]]++]=t;return{start:n,items:r}}function Ef(e){let t=e.length/3,n=2**Math.ceil(Math.log2(t*2+1)),r=new Int32Array(n).fill(-1),i=Int32Array.from(e,e=>Math.round(e*2e4)),a=new Uint32Array(t),o=[];for(let e=0;e<t;e++){let[t,s,c]=[i[e*3],i[e*3+1],i[e*3+2]],l=(Math.imul(t,73856093)^Math.imul(s,19349663)^Math.imul(c,83492791))&n-1;for(;;l=l+1&n-1){let n=r[l];if(n<0){r[l]=a[e]=o.length,o.push(e);break}let u=o[n]*3;if(i[u]===t&&i[u+1]===s&&i[u+2]===c){a[e]=n;break}}}let s=new Float64Array(o.length*3);return o.forEach((t,n)=>s.set(e.subarray(t*3,t*3+3),n*3)),{pointOf:a,at:s,points:o.length}}var ep=11;function tp({position:e,normal:t,index:n,keep:r=.3,error:i=.012}){let{pointOf:a,at:o,points:s}=Ef(e),c=Tf(a,s),l=Uint32Array.from(n),u=[0,0,0],d=(e,t,n)=>{let[r,i,a]=[o[e*3],o[e*3+1],o[e*3+2]],[s,c,l]=[o[t*3]-r,o[t*3+1]-i,o[t*3+2]-a],[d,f,p]=[o[n*3]-r,o[n*3+1]-i,o[n*3+2]-a];return u[0]=c*p-l*f,u[1]=l*d-s*p,u[2]=s*f-c*d,Math.sqrt(u[0]*u[0]+u[1]*u[1]+u[2]*u[2])},f=new Float64Array(s*ep),p=(e,t,n,r,i)=>{let a=-(t*o[e*3]+n*o[e*3+1]+r*o[e*3+2]),s=e*ep;f[s]+=i*t*t,f[s+1]+=i*t*n,f[s+2]+=i*t*r,f[s+3]+=i*t*a,f[s+4]+=i*n*n,f[s+5]+=i*n*r,f[s+6]+=i*n*a,f[s+7]+=i*r*r,f[s+8]+=i*r*a,f[s+9]+=i*a*a,f[s+10]+=i},m=(e,t,n)=>{let[r,i,a]=[o[n*3],o[n*3+1],o[n*3+2]],[s,c]=[e*ep,t*ep],l=e=>f[s+e]+f[c+e];return Math.max(0,r*(r*l(0)+2*(i*l(1)+a*l(2)+l(3)))+i*(i*l(4)+2*(a*l(5)+l(6)))+a*(a*l(7)+2*l(8))+l(9))/(l(10)||1)},h=new Set;for(let e=0;e<l.length;e+=3)for(let t=0;t<3;t++)h.add(a[l[e+t]]*s+a[l[e+(t+1)%3]]);let g=new Uint8Array(s);for(let e=0;e<l.length;e+=3){let t=[a[l[e]],a[l[e+1]],a[l[e+2]]],n=d(...t);if(!n)continue;let[r,i,c]=[u[0]/n,u[1]/n,u[2]/n];for(let e of t)p(e,r,i,c,n);for(let e=0;e<3;e++){let[a,l]=[t[e],t[(e+1)%3]];if(h.has(l*s+a))continue;g[a]=g[l]=1;let[u,d,f]=[o[l*3]-o[a*3],o[l*3+1]-o[a*3+1],o[l*3+2]-o[a*3+2]],m=Math.sqrt(u*u+d*d+f*f)||1;for(let e of[a,l])p(e,(d*c-f*i)/m,(f*r-u*c)/m,(u*i-d*r)/m,n*4)}}let _=n.length*r,v=new Uint8Array(s),y=new Int32Array(s);for(;l.length>_;){let e=Tf(l.map(e=>a[e]),s),[n,r,o]=[[],[],[]];for(let e=0;e<l.length;e+=3)for(let t=0;t<3;t++){let s=a[l[e+t]],c=a[l[e+(t+1)%3]];if(s>c&&!(g[s]&&g[c]))continue;let[u,d]=[m(s,c,c),m(s,c,s)],f=Math.min(u,d);f>i*i||(n.push(u<=d?s:c),r.push(u<=d?c:s),o.push(f))}let p=Uint32Array.from(o.keys()).sort((e,t)=>o[e]-o[t]);v.fill(0),y.fill(-1);let h=l.length-_,b=0;for(let t=0;t<p.length&&h>0;t++){let[i,o]=[n[p[t]],r[p[t]]];if(v[i]||v[o])continue;let s=!1,c=0;for(let t=e.start[i];t<e.start[i+1]&&!s;t++){let n=e.items[t]-e.items[t]%3,[r,f,p]=[a[l[n]],a[l[n+1]],a[l[n+2]]];if(r===o||f===o||p===o){c++;continue}let m=d(r,f,p),[h,g,_]=u,v=d(r===i?o:r,f===i?o:f,p===i?o:p);s=h*u[0]+g*u[1]+_*u[2]<.25*m*v}if(!s){y[i]=o,b++,v[o]=1;for(let t=e.start[i];t<e.start[i+1];t++){let n=e.items[t]-e.items[t]%3;for(let e=0;e<3;e++)v[a[l[n+e]]]=1}for(let e=0;e<ep;e++)f[o*ep+e]+=f[i*ep+e];h-=c*3}}if(!b)break;let x=e=>{let n=y[a[e]];if(n<0)return e;let r=0,i=-1/0;for(let a=c.start[n];a<c.start[n+1];a++){let n=c.items[a],o=t[e*3]*t[n*3]+t[e*3+1]*t[n*3+1]+t[e*3+2]*t[n*3+2];o>i&&([r,i]=[n,o])}return r},S=0;for(let e=0;e<l.length;e+=3){let[t,n,r]=[x(l[e]),x(l[e+1]),x(l[e+2])];a[t]!==a[n]&&a[n]!==a[r]&&a[r]!==a[t]&&(l[S++]=t,l[S++]=n,l[S++]=r)}l=l.slice(0,S)}return l}function np({index:e,...t},n){let r=t.position.length/3,i=new Int32Array(r).fill(-1),a=[];for(let e of n)i[e]<0&&(i[e]=a.push(e)-1);return{...Object.fromEntries(Object.entries(t).map(([e,t])=>{let n=t.length/r,i=new t.constructor(a.length*n);return a.forEach((e,r)=>{for(let a=0;a<n;a++)i[r*n+a]=t[e*n+a]}),[e,i]})),index:n.map(e=>i[e])}}var rp=`simplify`;function ip(e){return new Promise((t,n)=>{let r=new Worker(new URL(new URL(`simplify-CfsLxZwn.js`,import.meta.url).href,``+import.meta.url),{type:`module`,name:rp});r.onmessage=({data:e})=>{r.terminate(),t(e)},r.onerror=e=>{r.terminate(),n(Error(e.message||`The shapes could not be simplified`))},r.postMessage(e)})}typeof document>`u`&&globalThis.name===rp&&(onmessage=({data:e})=>{let t=e.map(tp);postMessage(t,t.map(e=>e.buffer))});var ap=Math.PI/180,op=(e,t,n)=>e+(t-e)*n,sp=(e,t,n)=>Math.min(n,Math.max(t,e)),J=(e,t,n)=>{let r=sp((n-e)/(t-e),0,1);return r*r*(3-2*r)},cp=(e,t)=>Math.exp(-((e/t)**2)),lp=(e,t,n)=>{if(e-t>=n)return t;if(t-e>=n)return e;let r=n-Math.abs(e-t);return Math.min(e,t)-r*r*.25/n},up=(e,t,n)=>-lp(-e,t,n);function dp(e,t=!1){let n=e.length,[r,i]=[e.map(e=>e[0]),e.map(e=>e[1])],[a,o]=[new Float64Array(n),new Float64Array(n)];t&&(a[0]=-.5,o[0]=3/(r[1]-r[0])*((i[1]-i[0])/(r[1]-r[0])));for(let e=1;e<n-1;e++){let t=(r[e]-r[e-1])/(r[e+1]-r[e-1]),n=t*a[e-1]+2;a[e]=(t-1)/n;let s=(i[e+1]-i[e])/(r[e+1]-r[e])-(i[e]-i[e-1])/(r[e]-r[e-1]);o[e]=(6*s/(r[e+1]-r[e-1])-t*o[e-1])/n}let s=0;if(t){let e=r[n-1]-r[n-2];s=(3/e*(-(i[n-1]-i[n-2])/e)-.5*o[n-2])/(.5*a[n-2]+1)}o[n-1]=s;for(let e=n-2;e>=0;e--)o[e]=a[e]*o[e+1]+o[e];return e=>{let t=sp(e,r[0],r[n-1]),a=0;for(;a<n-2&&t>r[a+1];)a++;let s=r[a+1]-r[a],[c,l]=[(r[a+1]-t)/s,(t-r[a])/s];return c*i[a]+l*i[a+1]+((c**3-c)*o[a]+(l**3-l)*o[a+1])*s*s/6}}function fp(e,t=96){let n=dp(e),[r,i]=[e[0][0],e.at(-1)[0]],a=Float64Array.from({length:t+2},(e,a)=>n(op(r,i,Math.min(1,a/t)))),o=t/(i-r);return e=>{let n=sp((e-r)*o,0,t),i=Math.floor(n);return a[i]+(a[i+1]-a[i])*(n-i)}}var pp=80,mp={45:[[180.5,0],[178.8,15],[173.4,30],[162,44],[148,54.5],[122,66.5],[88,74.5],[60,76],[30,67],[4,43],[-10,0]],34:[[182,0],[180.8,12],[177.8,24],[171.5,36],[162,46],[152,53],[138,58.5],[118,65],[88,73.5],[60,75.5],[30,67],[4,43],[-10,0]],27:[[182,0],[180,11],[175.6,22],[170.8,32],[163.8,42],[156,49.5],[148,55],[136,59.5],[116,65],[88,72.5],[60,75],[30,66],[4,42],[-9,0]],19:[[177.5,0],[174,10],[169,20],[166,30],[162,40],[155,49],[147.5,56],[135,61],[114,66],[88,71.5],[60,73.5],[30,65],[5,41.5],[-8,0]],10:[[176,0],[170,9],[163,20],[161.4,30],[157.5,40],[153,50],[146,57],[134,62.5],[112,67],[88,70.5],[60,72],[30,63],[6,40.5],[-6,0]],0:[[179,0],[173.4,9],[168.8,19],[166.4,31],[161.4,41],[154,50.8],[143.5,58.5],[129,65],[108,69],[88,69.5],[60,70],[32,60],[9,38],[-2,0]],"-12":[[183,0],[176.4,9],[170.6,20],[167,32],[161.4,42],[152.4,51.4],[138.5,59],[124,65.5],[106,68.5],[88,68],[62,67],[36,55],[15,34],[5,0]],"-24":[[181,0],[176,11],[171,22],[166,32],[159.8,41],[150,50.4],[137,58],[121,63.4],[104,66.4],[86,66],[64,62],[42,50],[24,30],[16,0]],"-36":[[180,0],[178,10],[173.2,20],[166.8,30],[158.8,39.4],[149,49],[136,57],[119,61.4],[103,63.8],[86,63.6],[66,58],[48,45],[32,27],[25,0]],"-48":[[180,0],[178,10],[172.6,19],[165,28],[157.6,38.4],[147.8,47.2],[135,55.2],[118,60],[101,61],[85,60.8],[68,54],[52,41],[38,24],[32,0]],"-60":[[177.6,0],[175.8,9],[170.6,18],[164.2,26.4],[156.4,35.8],[146.4,44.6],[133,52.4],[117,57.2],[99,58],[84,56.8],[69,49],[55,37],[43,22],[38,0]],"-72":[[177,0],[175.6,8],[171.4,16],[164.6,24],[155.2,32.2],[143.4,40.2],[129.4,47.2],[114,51.8],[98,53],[84,50.5],[71,44],[58,33],[48,19],[44,0]],"-84":[[179.8,0],[178.4,8],[174,16],[166.2,23.4],[155,30.2],[141.4,37],[127,43],[112.6,47],[98,47.5],[85,44.5],[73,38],[62,28],[54,16],[50,0]],"-98":[[177.5,0],[176,8],[171,15],[162,21.5],[150,27.5],[136,33],[122,38],[109,40.5],[97,40.5],[86,37.5],[76,31],[67,22],[60,12],[57,0]]},hp={turns:72,low:-128,step:3,rows:78};function gp(e,t,n){let r=76*(1-9e-4*(e-62)),[i,a,o]=[(e-85)/95,(t-45)/79,n/r],s=Math.sqrt(i*i+(Math.abs(a)**2.14+Math.abs(o)**2.14)**(2/2.14)),c=Math.sqrt((i/95)**2+(a/79)**2+(o/r)**2)||1e-9;return s*(s-1)/c}var _p=null;function vp(){let{turns:e,low:t,step:n,rows:r}=hp,i=Object.entries(mp).map(([e,t])=>[Number(e),t]);for(let e of[60,72,84,96])i.push([e,Array.from({length:15},(t,n)=>{let r=n/14*Math.PI,[i,a]=[20,130];for(let t=0;t<24;t++){let t=(i+a)/2;gp(pp+t*Math.cos(r),e,t*Math.sin(r))<0?i=t:a=t}return[pp+i*Math.cos(r),i*Math.sin(r)]})]);i.sort((e,t)=>e[0]-t[0]);let a=i.map(([,e])=>dp(e.map(([e,t])=>[Math.atan2(t,e-pp),Math.hypot(t,e-pp)]),!0)),o=new Float64Array((e+1)*r);for(let s=0;s<=e;s++){let c=s/e*Math.PI,l=dp(i.map(([e],t)=>[e,a[t](c)]));for(let i=0;i<r;i++)o[i*(e+1)+s]=l(t+i*n)}let s=new Float64Array(o.length),c=(t,n)=>o[sp(n,0,r-1)*(e+1)+(t<0?-t:t>e?2*e-t:t)];for(let t=0;t<r;t++)for(let r=0;r<=e;r++){let i=(c(r,t+1)-c(r,t-1))/(2*n),a=(c(r+1,t)-c(r-1,t))/(2*Math.PI/e)/c(r,t);s[t*(e+1)+r]=1/Math.sqrt(1+i*i+a*a)}_p={reach:o,flat:s}}function yp(e,t,n){_p||vp();let{turns:r,low:i,step:a,rows:o}=hp,s=Math.hypot(e-pp,n),c=Math.atan2(n,e-pp)/Math.PI*r,l=sp((t-i)/a,1,o-2.51),[u,d]=[Math.round(c),Math.round(l)],[f,p]=[c-u,l-d],[m,h,g]=[.5*(.5-f)**2,.75-f*f,.5*(.5+f)**2],_=r+1,[v,y,b]=[u>0?u-1:1,u,u<r?u+1:r-1],{reach:x,flat:S}=_p,C=0;for(let e=-1;e<2;e++){let t=(d+e)*_,n=e<0?.5*(.5-p)**2:e?.5*(.5+p)**2:.75-p*p;C+=n*(m*x[t+v]+h*x[t+y]+g*x[t+b])}return(s-C)*S[d*_+y]}function bp(e,t,n,r,i,a){let[o,s,c]=[e/r,t/i,n/a],l=Math.sqrt(o*o+s*s+c*c),u=Math.sqrt((o/r)**2+(s/i)**2+(c/a)**2)||1e-9;return l*(l-1)/u}var xp=(...e)=>Float64Array.from(e.slice(1).flatMap(([t,n,r,i],a)=>{let[o,s,c,l]=e[a];return[o,s,c,t-o,n-s,r-c,1/((t-o)**2+(n-s)**2+(r-c)**2),l,i-l]}));function Sp(e,t,n,r){let i=1/0;for(let a=0;a<r.length;a+=9){let o=e-r[a],s=t-r[a+1],c=n-r[a+2],[l,u,d]=[r[a+3],r[a+4],r[a+5]],f=(o*l+s*u+c*d)*r[a+6];f=f<0?0:f>1?1:f;let[p,m,h]=[o-l*f,s-u*f,c-d*f],g=Math.sqrt(p*p+m*m+h*h)-r[a+7]-r[a+8]*f;g<i&&(i=g)}return i}var Cp={at:[158.6,13.5,31.8],radius:12.2,cornea:.95,iris:5.9},wp=14,Tp={inner:-15,outer:13.2},Ep=e=>op(-1.5,.7,(e-Tp.inner)/(Tp.outer-Tp.inner)),em=fp([[-15,0],[-13.6,.8],[-11.6,2.05],[-9,3.15],[-5,4.05],[-1,4.3],[3,4.05],[7,3.15],[10,1.95],[12,.8],[13.2,0]]),tm=fp([[-15,0],[-13.6,-.6],[-11.6,-1.35],[-9,-2.4],[-5,-3.65],[-1,-4.35],[3,-4.5],[7,-3.8],[10,-2.5],[12,-1.05],[13.2,0]]),nm=e=>[Ep(e)+em(e),Ep(e)+tm(e)];function rm(e,t,n,r){let[i,a,o]=[r-Cp.at[2],n-Cp.at[1],t-Cp.at[0]],s=bp(o,a,i,wp,wp,15.8);e=lp(e,s,op(6,2.2,J(-1,6,a)));let[c,l]=nm(i),u=Math.max(Tp.inner-i,i-Tp.outer,0),d=Math.hypot(Math.max(a-c,l-a),u)*(u||Math.max(a-c,l-a)>0?1:-1),f=Math.max(d,11.1-Math.hypot(o,a,i),op(-2,3.6,J(8.5,11.8,Math.abs(i+.5)))-o);return e=up(e,f,.9),e=lp(e,bp(o-3.4,a+.9,i+12.7,3.1,2,2.6),1.4),lp(e,bp(o-2.4,a-.3,i-12.3,3.2,2.6,2.5),1.2)}function im(e,t,n){let[r,i,a]=[Math.abs(n)-Cp.at[2],t-Cp.at[1],e-Cp.at[0]];if(r<Tp.inner-3||r>Tp.outer+3||a<0||Math.hypot(a,i,r)>19)return[0,0];let o=Math.atan2(i,a)/ap,[s,c]=nm(sp(r,Tp.inner,Tp.outer)),l=Math.sqrt(Math.max(9,wp**2*.93-r*r)),[u,d]=[Math.atan2(s,l)/ap,Math.atan2(c,l)/ap],f=sp((u-d)/44,0,1),p=(u+d)/2;return o>=p?[f*J(p-1,u-4,o)*(1-J(u+9,u+30,o)),0]:[0,f*J(p+1,d+4,o)*(1-J(5,26,d-o))]}var am=xp([170.8,19,0,6],[177.4,6,0,6.6],[185.4,-6,0,6.8],[191,-14.5,0,7]),om=xp([190.5,-21.6,0,3.6],[179,-26.6,0,3.8]),sm=xp([190,-19.2,7.8,4.6],[184.4,-19.4,12.4,5],[178.6,-21.8,14,4.2],[175.8,-25,12,3]),cm=xp([190.5,-29,4.2,1.9],[186.8,-27.4,6.4,2.7],[181.6,-27.4,8.6,2.5]),lm=xp([186,-27,6.6,2.7],[184.4,-17,6.2,2]);function um(e,t,n,r){let i=Sp(t,n,r,am);i=lp(i,bp(t-192,n+17.4,r,7.6,6.8,8.2),7),i=lp(i,Sp(t,n,r,om),4);let a=Sp(t,n,r,sm),o=op(3,15,J(-16,8,n));return e=lp(e,i,o),e=lp(e,a,3.4),up(e,lp(Sp(t,n,r,cm),Sp(t,n,r,lm),2),1.6)}function dm(...e){let t=[...e.slice(1).reverse().map(([e,t,n,r])=>[e,t,-n,r]),...e],[n,r,i]=[0,1,3].map(e=>fp(t.map(t=>[t[2],t[e]]),120)),a=e.at(-1)[2],o=fp(Array.from({length:29},(e,t)=>{let i=a*t/28;return[i,1/Math.hypot(1,n(i+.5)-n(i-.5),r(i+.5)-r(i-.5))]}),56);return(e,t,s)=>{let c=Math.max(0,s-a);return Math.sqrt(((e-n(s))**2+(t-r(s))**2)*o(s)**2+c*c)-i(s)}}var fm=dm([179.8,-45.3,0,3.5],[180,-44.9,4.4,3.6],[178.2,-45.5,10,3.2],[174.4,-46.8,16,2.5],[169.8,-48,21.8,1.6],[163.6,-49,27.5,.7]),pm=dm([178.4,-52.5,0,3.9],[178.1,-52.5,6,3.9],[176.2,-52.2,12,3.4],[172.4,-51.5,18,2.5],[168.8,-50.5,22.6,1.5],[163.6,-49.3,27.5,.7]),mm=fp([[0,-42],[2,-41.6],[4.6,-41.1],[7.6,-41.6],[12,-43.2],[18,-45.8],[23,-48],[26.8,-49.3]],40),hm=fp([[0,-57.3],[5,-57.2],[10,-56.3],[15,-54.7],[20,-52.5],[24,-50.5],[26.8,-49.3]],40),gm=xp([171,-48.9,23,.5],[166.6,-49.6,28.6,.3]);function _m(e,t,n,r){let i=lp(fm(t,n,r),pm(t,n,r),.8);return e=lp(e,i,op(op(4.5,8,J(-52,-57,n)),1.2,J(15,25,r))),up(e,Sp(t,n,r,gm),2)}var vm={at:[82,0,70],back:15*ap,off:21*ap},ym=[-Math.sin(vm.back),Math.cos(vm.back),0],bm=[-Math.cos(vm.back)*Math.cos(vm.off),-Math.sin(vm.back)*Math.cos(vm.off),Math.sin(vm.off)],xm=[Math.cos(vm.back)*Math.sin(vm.off),Math.sin(vm.back)*Math.sin(vm.off),Math.cos(vm.off)];function Sm(e,t,n){let[r,i,a]=[e-vm.at[0],t-vm.at[1],n-vm.at[2]];return[r*bm[0]+i*bm[1]+a*bm[2],r*ym[0]+i*ym[1],r*xm[0]+i*xm[1]+a*xm[2]]}function Cm(e,t){let n=sp(((e-7.5)*6+(t+19.5)*30)/936,0,1);return Math.hypot(e-7.5-6*n,t+19.5-30*n)-op(9.6,20,n)}var wm=(e,t,n,r,i)=>Math.hypot(e-n,t-r)-i,Tm=xp([16.2,10.6,3,2.3],[14,22,2.6,1.6]),Em=xp([16,10.4,3,2.2],[4,13.6,2,1.7]),eh=xp([-1,7.6,-.5,2.3],[9,2.6,-7.2,1.2]);function th(e,t,n,r){let[i,a,o]=Sm(t,n,r),s=Cm(i,a),c=Math.atan2(a-8,i-12)/ap,l=1+.06*Math.max(0,i)+1.2*J(-12,-2,s),u=-lp(-s,-(Math.abs(o-l)-1.7),2.4),d=op(.6,2.7,J(-68,-20,c)*(c>120?1-.4*J(150,190,c):1));u=lp(u,Math.hypot(s+2.5,(o-l-1.6)*.85)-d,1.6);let f=Math.atan2(+a,i-8)/ap,p=J(-88,-50,f)*(1-J(48,66,f));return u=lp(u,Math.hypot(wm(i,a,7.4,.4,14),o-l-1.3)-op(.4,2.7,p),2),u=lp(u,Sp(i,a,o,Tm),3),u=lp(u,Sp(i,a,o,Em),2.4),u=lp(u,bp(i-7.2,a+21,o-1.6,8.6,8.8,3.3),3),u=up(u,i+3,5),e=lp(e,u,3),e=up(e,bp(i-7.4,a+.5,o-1,11,12.4,8),3.4),e=lp(e,Sp(i,a,o,eh),4.5),e=lp(e,bp(i+.6,a+3.6,o-.6,3.6,5.2,3.2),4.4),e=lp(e,bp(i-6.4,a+13.4,o-2.6,3.6,2.5,2.6),2)}var nh=[168,-98.5,-.344,-.939],rh=(e,t)=>.7*cp(t+18,16)*J(172,190,e),ih=(e,t)=>.55*(t/(18+Math.abs(t)))*J(-34,-46,e)*J(-90,-70,e);function ah(e,t,n){let r=Math.hypot(e-88,t-8,n)-132;if(r>60)return r;e>150&&(n+=rh(e,t),t+=ih(t,n));let i=Math.abs(n),a=yp(e,t,i);return t>52&&(a=op(a,gp(e,t,i),J(52,74,t))),e>120&&(a-=oh(e,t,i,n)),t<-40&&(a=-lp(-a,-((e-nh[0])*nh[2]+(t-nh[1])*nh[3]),13)),Math.hypot(e-Cp.at[0],t-Cp.at[1],i-Cp.at[2])<27&&(a=rm(a,e,t,i)),Math.hypot(e-184,t+8,i)<42&&(a=um(a,e,t,i)),Math.hypot(e-176,t+49,i)<36&&(a=_m(a,e,t,i)),Math.hypot(e-66,t,i-76)<46&&(a=th(a,e,t,i)),a}function oh(e,t,n,r){let i=0;i+=.7*cp(t-30-.08*n,8)*cp(n-22,15);let a=J(-43,-38,t)*(1-J(-30,-26,t));i+=a*(.5*cp(n-5.2,2.8)-.75*cp(n,2.8));let o=19+(-20-t)*.46;i+=(-.55*cp(n-o,3.6)+.35*cp(n-o-7,7))*J(-50,-40,t)*(1-J(-24,-17,t)),i+=1.2*cp(t+8,13)*cp(n-38,14)+.7*cp(t+50,8)*cp(n-34,6);let s=7-.5*(n-16);return i-=.4*cp(t-s+3,4)*J(14,20,n)*(1-J(34,46,n)),(i+=1.1*cp(t+83,9)*cp(n-3,9)-.6*cp(t+68,5)*cp(n,17))*J(120,135,e)}function sh(e,t,n){let r=Math.abs(n);if(Math.hypot(e-88,t-8,n)>140)return 0;let[i,a,o]=[r-Cp.at[2],t-Cp.at[1],e-Cp.at[0]];if(o>-4&&i>-20&&i<20&&a>-11&&a<13||e>160&&r<30&&t>-62&&t<-37||e>170&&r<20&&t>-33&&t<-8)return 3;if(r>62&&e>30&&e<98&&t>-42&&t<44){let[n,i,a]=Sm(e,t,r),o=Cm(n,i);return o<1.5&&a>-1.5?3:o<5?2:1}return e>140&&r<46&&t<42&&t>-66?2:+(e>92&&t<62)}var ch=[[197,-18,0,13,.8],[182,-21,14,8,.55],[160,-14,40,20,.6],[181,-84,0,13,.28],[180,24,0,10,.18]],lh=[[163,4,28,9,.26],[165,14,18,6,.35],[140,-74,34,24,.62],[172,-72,8,18,.4],[174,-34,14,9,.35],[140,42,56,22,.35]],uh=[[181,-84,0,14,.3]],dh=e=>-48.75-.35*cp(e,4)-.5*J(8,24,e);function fh(e,t,n){e>150&&(n+=rh(e,t),t+=ih(t,n));let r=Math.abs(n),i=n=>{let i=0;for(let a=0;a<n.length;a++){let o=n[a],s=((e-o[0])**2+(t-o[1])**2+(r-o[2])**2)/(o[3]*o[3]);s<6&&(i=Math.max(i,o[4]*Math.exp(-s)))}return i},[a,o,s,c]=[i(ch),0,0,0],l=i(lh);if(r>62){let[n,i,s]=Sm(e,t,r),c=Cm(n,i);if(c<4&&n>-3&&s>-6){let e=(1-J(0,4,c))*J(-3,3,n);a=Math.max(a,e*(.3+.22*J(-7,-1,c))),o=e*J(-9,-3,c)*.5,l*=1-e}}e>172&&r<19&&t>-30&&t<-10&&(o=Math.max(o,.35*J(9,14,r))),e>160&&r<27&&t<-36&&t>-62&&(s=J(-.7,.7,Math.min(mm(r)-t,t-hm(r))-.2)*J(26.6,24,r),a=Math.max(a,.45*s),l*=1-s);let[u,d,f]=[r-Cp.at[2],t-Cp.at[1],e-Cp.at[0]];if(f>-3&&Math.hypot(f,d,u)<19){let[e,t]=nm(sp(u,Tp.inner,Tp.outer)),n=Math.max(Tp.inner-u,u-Tp.outer,0),r=Math.max(d-e,t-d,n);s=Math.max(s,.75*(1-J(-.1,.9,r))),a=Math.max(a,.5*(1-J(.4,3.2,r)),.2*cp(r-4,5))}c=J(150,176,e)*(1-J(12,34,r))*J(-30,-20,t)*.8+i(uh);let p=e>163&&r<28?.9*cp(t-dh(r),.75)*(1-J(25,28,r)):0;return{blood:a,cold:l,thin:o,lip:s,oil:c,brow:Math.max(gh(e,t,r),p),hair:function(e,t,n){let r=op(-14,-40,J(80,30,e)),[i,a]=Sm(e,t,n),o=n>60?J(1,7,Cm(i,a)):1;return J(9,-9,e-ph(t))*J(r-6,r+6,t)*o}(e,t,r)}}var ph=fp([[-12,88],[0,95],[14,98],[26,104],[36,117],[46,133],[56,146],[64,153],[70,159],[76,168],[84,182]],60),mh=fp([[10,27],[16,28.6],[24,31],[32,33],[40,33.8],[47,31.9],[54,27.4]],60),hh=fp([[10,3.6],[14,5],[22,5.4],[32,4.4],[42,3],[50,1.7],[54,.7]],60);function gh(e,t,n){return n<8||n>56||e<130||t<15||t>45?0:(1-J(.45,1.25,Math.abs(t-mh(n))/hh(n)))*J(9,17,n)*(1-J(48,55,n))}function _h(e,t,n=200){let r=n;for(let n=0;n<40;n++){let n=ah(r,e,t);if(n<.02)break;r-=n*.8}return r}function vh(e,t,n,r=.6){let i=[ah(e+r,t,n)-ah(e-r,t,n),ah(e,t+r,n)-ah(e,t-r,n),ah(e,t,n+r)-ah(e,t,n-r)],a=Math.hypot(...i)||1;return i.map(e=>e/a)}function yh(e=1){let t=function(e){let t=e;return()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/2**32}(11),n=Object.fromEntries([`brows`,...bh].map(e=>[e,{position:[],normal:[],index:[]}])),r=({position:e,normal:t,index:n},r,i,a)=>{let o=r.length,s=e.length/3;r.forEach((c,l)=>{let[u,d]=[r[Math.max(0,l-1)],r[Math.min(o-1,l+1)]],f=d.map((e,t)=>e-u[t]),p=[f[1]*a[2]-f[2]*a[1],f[2]*a[0]-f[0]*a[2],f[0]*a[1]-f[1]*a[0]],m=(Math.hypot(...p)||1)/(i*.5*(1-(l/(o-1))**2)),h=n=>{let[r,i,o]=c.map((e,t)=>e+n*p[t]/m);e.push(-i/1e3,r/1e3,o/1e3),t.push(-a[1],a[0],a[2])};if(l<o-1){h(-1),h(1);let e=s+l*2;l<o-2?n.push(e,e+1,e+3,e,e+3,e+2):n.push(e,e+1,e+2)}else h(0)})};for(let i of[-1,1]){let a=Math.round(330*e);for(let e=0;e<a;e++){let o=11+42*((e+t())/a)**.92,s=(t()+t()-1)*.9,c=mh(o)+s*hh(o)+i*.4,l=(o-11)/42,u=op(66,-10,J(0,.5,l))-22*J(.5,1,l)-s*26+(t()-.5)*20,d=op(5,8.5,J(0,.3,l))*op(1,.62,J(.6,1,l))*(.75+.4*t()),f=[],p=null;for(let e=0;e<4;e++){let t=e/3*d,n=(u-e*5*(s>0?1:-.4))*ap,[r,a]=[c+Math.sin(n)*t,o+Math.cos(n)*t],l=_h(r,a,186),m=vh(l,r,a);p??=m;let h=[-.2,.45,.75,.6][e];f.push([l+m[0]*h,r+m[1]*h,(a+m[2]*h)*i])}r(n.brows,f,.17,[p[0],p[1],p[2]*i])}for(let a of[!0,!1]){let o=Math.round((a?84:44)*e);for(let e=0;e<o;e++){let s=(e+.3+.4*t())/o,c=op(a?-11:-8,13,s),l=nm(c)[+!a]+(a?.35:-.35),u=13.65,d=Math.sqrt(Math.max(1,u*u-l*l-c*c*u*u/15.4**2)),f=(a?8.2:4.8)*(.55+.45*Math.sin(Math.PI*sp(s*.9+.16,0,1)))*(.8+.3*t()),p=(c*1.7+((e%3-1)*5+(t()-.5)*8)*-1)*ap,m=[],[h,g]=[0,0];for(let e=0;e<=4;e++){let t=[d+h*Math.cos(p),l+g,c+h*Math.sin(p)];m.push([Cp.at[0]+t[0],Cp.at[1]+t[1],(Cp.at[2]+t[2])*i]);let n=(a?op(-12,62,e/4):op(-34,6,e/4))*ap;h+=Math.cos(n)*f/4,g+=Math.sin(n)*f/4}r(n[xh(a,i)],m,a?.26:.17,[.3,a?-.95:.95,0])}}}return Object.fromEntries(Object.entries(n).map(([e,{position:t,normal:n,index:r}])=>[e,{position:new Float32Array(t),normal:new Float32Array(n),index:new Uint32Array(r)}]))}var bh=[`lidUpL`,`lidLowL`,`lidUpR`,`lidLowR`],xh=(e,t)=>`lid${e?`Up`:`Low`}${t<0?`L`:`R`}`;function Sh(e){let[t,n,r]=[[],[],[]],[i,a]=[28,6];for(let o=0;o<=i;o++){let s=op(-13.4,12.6,o/i),c=nm(s)[1]+.12,l=Cp.radius+.2+.55*J(-9,-14,s),u=Math.sqrt(Math.max(.5,l*l-c*c-s*s*(Math.abs(s)>10?.86:1))),d=.42*Math.sin(Math.PI*(o+.6)/(i+1.2))**.5;for(let l=0;l<a;l++){let f=l/a*2*Math.PI,p=[Math.cos(f)*.9,Math.sin(f),0],m=[Cp.at[0]+u+p[0]*d,Cp.at[1]+c+p[1]*d,e*(Cp.at[2]+s)];if(t.push(-m[1]/1e3,m[0]/1e3,m[2]/1e3),n.push(-p[1],p[0],0),o===i)continue;let[h,g]=[o*a+l,o*a+(l+1)%a],_=[h,g,g+a,h,g+a,h+a];r.push(...e>0?_:_.reverse())}}return{position:new Float32Array(t),normal:new Float32Array(n),index:new Uint32Array(r)}}function Ch(e,t,n,[r,i,a]){let o=Math.abs(n),s=0;if(e>172&&o<14&&t>-30&&t<-10)s=J(1.6,.5,Math.min(Sp(e,t,o,cm),Sp(e,t,o,lm)))*J(-28.4,-25.4,t);else if(o>55&&Math.hypot(e-78,t)<20){let[n,r,i]=Sm(e,t,o);s=.9*cp(n-2.6,3.4)*cp(r+2.4,3.6)*J(-1,-4.5,i)}let c=0;for(let[o,s]of[[2.6,.27],[8,.36],[24,.37]])c+=s*sp(1-ah(e+r*o,t+i*o,n+a*o)/o,0,1);return(1-c)*(1-s)}function wh(e,t=2.2){for(let n=0;n<4;n++){let n=ah(...e)+t;if(n<=0)break;let r=vh(...e,1.2);for(let t=0;t<3;t++)e[t]-=r[t]*n}return e}var Th=Math.PI/180,Eh=1.7,eg=.2674*Eh,tg=.706*eg,ng=Eh/1.75,rg={spineA:.18*ng,spineB:.28*ng,neck:.125*ng,skull:.18,femur:eg,tibia:.83*eg,foot:.135,toes:.055,humerus:tg,forearm:.75*tg,hand:.108*Eh*.48,fingers:.108*Eh*.52},ig=.125*ng,ag=(rg.spineA+rg.spineB)/2.7;Object.assign(rg,{tailA:1.9*ag,tailB:1.7*ag,tailC:1.3*ag});var og={spineA:.021,spineB:.018,neck:.012,skull:.07,tailA:.022,tailB:.015,tailC:.009,femur:.015,tibia:.013,foot:.02,toes:.008,humerus:.012,forearm:.01,hand:.02,fingers:.007},sg={spineA:.2,spineB:.24,neck:.02,skull:.07,tailA:.1,tailB:.04,tailC:.01,femur:.1,tibia:.045,foot:.01,toes:.004,humerus:.027,forearm:.016,hand:.004,fingers:.002},cg={along:-.075,down:.045,z:.088},lg={back:.045,down:.115,z:.158},ug=.5,dg=9,fg=.0095,pg=.0125,mg=(e,t)=>rg[e]*Math.sin(t*Th),hg=e=>-Object.entries(e).reduce((e,[t,n])=>e+mg(t,n),0),gg=(e,t,n)=>e+(t-e)*n,_g=(e,t,n)=>Math.min(n,Math.max(t,e)),vg=(e,t,n)=>{let r=_g((n-e)/(t-e),0,1);return r*r*(3-2*r)},yg=(e,t,n)=>[e*Math.cos(n*Th)+t*Math.sin(n*Th),e*Math.sin(n*Th)-t*Math.cos(n*Th)],bg={spikes:[`nose`],tilt:0,droop:28,outcome:`walks`},xg=e=>{let t={...bg,...e};return{...t,droop:_g(t.droop,0,60),tailBroken:t.tailBroken??t.outcome===`tailBreaks`}},Sg=40;function Cg(e){let{tilt:t,outcome:n}=xg(e);return n===`topples`?`heap`:t>=Sg?`upright`:`fours`}var wg={fours({droop:e,tailBroken:t}){let n={humerus:[252,8],forearm:[279],hand:[298],fingers:[0]},r=e=>Object.fromEntries(Object.entries(e).map(([e,[t]])=>[e,t])),i=fg+hg(r(n))+lg.down,a=i-cg.down-pg,o=e=>({femur:[gg(292,318,e),2.5],tibia:[gg(255,195,e)],foot:[295],toes:[0]}),[s,c]=[0,1];for(let e=0;e<40;e++){let e=(s+c)/2;hg(r(o(e)))>a?s=e:c=e}return{height:i,spine:[0,0],headDown:[-16,-29],neckUp:34,sway:7,tail:t?[[`tailA`,188,0],[`tailB`,262,0],[`tailC`,250,0]]:[[`tailA`,186+e*.57,0],[`tailB`,188+e*.75,0],[`tailC`,189+e*.6,0]],tailStretch:1,arms:[n,n],legs:[o(s),o(s)]}},upright({tilt:e,tailBroken:t}){let n=gg(64,80,_g((e-Sg)/35,0,1)),r={humerus:[276,9],forearm:[331,-4],hand:[348],fingers:[328]},i={femur:[288,3],tibia:[259],foot:[333],toes:[0]},[,a]=yg(cg.along,cg.down,n),o=pg-a+hg({femur:288,tibia:259,foot:333}),s=t?[[`tailA`,212,0],[`tailB`,280,0],[`tailC`,203,0]]:[[`tailA`,246,0],[`tailB`,231,0],[`tailC`,208,0]],c=o-ig*Math.sin(n*Th)-.016;return{height:o,spine:[n,n-5],headDown:[n-34,-38],neckUp:n-8,sway:0,tail:s,tailStretch:c/hg(Object.fromEntries(s)),arms:[r,r],legs:[i,i]}},heap({tailBroken:e}){return{height:.152,spine:[16,33],headDown:[-14,-46],neckUp:50,sway:0,tail:e?[[`tailA`,152,4],[`tailB`,238,10],[`tailC`,183,40]]:[[`tailA`,156,6],[`tailB`,164,16],[`tailC`,187,26]],tailStretch:1,arms:[{humerus:[334,44],forearm:[333.5,14],hand:[352,6],fingers:[0,4]},{humerus:[206,24],forearm:[341.3,8],hand:[352,4],fingers:[0,4]}],legs:[{femur:[185,16],tibia:[180.4,6],foot:[191,4],toes:[180,4]},{femur:[-4,76,90],tibia:[183,6,90],foot:[180,48,90],toes:[180,48,90]}]}}},Tg={leg:[`femur`,`tibia`,`foot`,`toes`],arm:[`humerus`,`forearm`,`hand`,`fingers`]},Eg=[`hipL`,`hipR`,`shoulderL`,`shoulderR`],e_={hipL:`leg`,hipR:`leg`,shoulderL:`arm`,shoulderR:`arm`},t_=20,n_=13,r_=[-6,16];function i_(e){let{limbs:t}=xg(e);if(!t)return null;let n=e=>Eg.filter(n=>t[n]===e),[r,i]=n(`arm`),a={heel:n(`leg`)[0],thumbL:r,thumbR:i,...t},o={...e_,heel:`hipL`,thumbL:`shoulderL`,thumbR:`shoulderR`};return Object.keys(o).every(e=>a[e]===o[e])?null:a}var a_=e=>!!e&&Eg.some(t=>e[t]!==e_[t]),o_=(e,t)=>!t||t[e]===e_[e]?e.at(-1):`@${e}`,s_=([e,t,n],r)=>{let[i,a]=[Math.cos(r*Th),Math.sin(r*Th)];return[e,t*i-n*a,t*a+n*i]};function c_({height:e,spine:t,lean:n,tip:r}){let i=[0,e,0];return[`spineA`,`spineB`].map((e,a)=>{let[o,s]=[t[a]*Th,n[a]*Th],c=s_([Math.cos(o),Math.sin(o),0],r[a]),l=s_([Math.sin(s)*Math.sin(o),-Math.sin(s)*Math.cos(o),Math.cos(s)],r[a]),u=rg[e],d={id:e,bone:e,start:i,end:i.map((e,t)=>e+c[t]*u),length:u,lateral:l};return i=d.end,d})}var l_=([e,t])=>Object.fromEntries(Eg.map(n=>{let r=n.endsWith(`L`)?-1:1;return[n,n.startsWith(`hip`)?o1(t1(e),[cg.down,cg.along,r*cg.z]):o1(t1(t),[lg.down,t.length-lg.back,r*lg.z])]})),u_={leg:{femur:[292,26,3],tibia:[255,-60,0],foot:[295,0,0],toes:[0,0,0]},arm:{humerus:[252,-27,8],forearm:[279,39,0],hand:[298,0,0],fingers:[0,0,0]}},d_={leg:[-.2,1.45],arm:[-.3,1.3]},f_={leg:pg,arm:fg},p_={leg:.74,arm:.63},m_=(e,t)=>Object.fromEntries(Object.entries(u_[e]).map(([e,[n,r,i]])=>[e,[n+r*t,i]])),h_=e=>-Object.entries(e).reduce((e,[t,[n,r]])=>e+mg(t,n)*Math.cos(r*Th),0);function g_(e,t){let[n,r]=d_[e];for(let i=0;i<40;i++){let i=(n+r)/2;h_(m_(e,i))+f_[e]>t?n=i:r=i}return m_(e,n)}function __(e,t,n){let r=l_(c_({...n,height:0}));return Math.min(...e.filter(e=>t[e]===`arm`).map(e=>h_(m_(`arm`,0))+f_.arm-r[e][1]))}var v_=(e,t)=>t[`${e}L`]===t[`${e}R`]?0:t[`${e}R`]===`arm`?1:-1,y_={hipL:{arm:{humerus:[188.6,28],forearm:[182.4,10],hand:[183,6],fingers:[180,6]}},hipR:{arm:{humerus:[196.6,62],forearm:[354.2,20],hand:[352,6],fingers:[0,4]}},shoulderL:{leg:{femur:[28,22],tibia:[250,2],foot:[335],toes:[0]}},shoulderR:{leg:{femur:[334.7,32],tibia:[357.4,10],foot:[78,10],toes:[82,10]}}},b_={L:-93,R:97},x_=122,S_={hip:15,shoulder:-22},C_={leg:.045,arm:.06},w_={leg:.08,arm:.05},T_={fours(e,t){let n={spine:[0,0],lean:[t_*v_(`hip`,t),n_*v_(`shoulder`,t)],tip:[0,0]},r=l_(c_({...n,height:0})),[i,a]=[`hip`,`shoulder`].map(e=>Math.min(...[`L`,`R`].map(n=>p_[t[e+n]]-r[e+n][1]))),o=_g(Math.asin((a-i)/(rg.spineA+rg.spineB))/Th,...r_),s={...n,spine:[o,o]},c=__(Eg,t,s),l=l_(c_({...s,height:c}));return{...s,height:c,hang:Object.fromEntries(Eg.map(e=>[e,g_(t[e],l[e][1])]))}},upright(e,t){let n=wg.upright(e),r=v_(`hip`,t),i={spine:n.spine,lean:[0,0],tip:[t_*r,-.5*t_*r]},a=__([`hipL`,`hipR`],t,i),o=c_({...i,height:a}),s=l_(o),c={shoulderL:{femur:[346,6],tibia:[272],foot:[330],toes:[340]},shoulderR:{femur:[314,6],tibia:[258],foot:[325],toes:[335]}},l=e=>t[e]===`leg`?c[e]:n.arms[0],u=o1(t1(o[0]),[0,-.12142857142857143,0])[1]-.016;return{...i,height:a,tailStretch:u/hg(Object.fromEntries(n.tail)),hang:Object.fromEntries(Eg.map(e=>[e,e.startsWith(`hip`)?g_(t[e],s[e][1]):l(e)]))}},heap(e,t){let{falls:n}=e,r=wg.heap(e);if(!(n in b_)){let e={hipL:r.legs[0],hipR:r.legs[1],shoulderL:r.arms[0],shoulderR:r.arms[1]};return{lean:[0,0],tip:[0,0],hang:Object.fromEntries(Eg.map(n=>[n,y_[n][t[n]]??e[n]]))}}let i=b_[n],[a,o]=[Math.cos(i*Th),Math.abs(Math.sin(i*Th))],s=(e,r)=>r.down*a+r.z*o+w_[t[e+n]],[c,l]=[Math.max(s(`hip`,cg),.036*a+.084*Math.hypot(a,1.86*o)),s(`shoulder`,lg)],u=Math.asin((l-c)/(rg.spineA+rg.spineB))/Th,d={height:c,spine:[u,u],lean:[i,i],tip:[0,0]},f=l_(c_(d)),p=T_.fours(e,t).hang,[m,h]=[{},{}];for(let e of Eg){let r=!e.endsWith(n),a=Tg[t[e]].reduce((e,t)=>e+rg[t],0),o=t=>Math.asin((f[e][1]-t)/a)/Th,s=r?n===`L`?-o(.12):0:o(C_[t[e]]),c=r?S_[e.slice(0,-1)]:0;m[e]=r?n===`L`?i:x_:Math.sign(i)*90;let l=e=>r&&(e===`hand`||e===`fingers`)?180:0;h[e]=Object.fromEntries(Object.entries(p[e]).map(([e,[t]])=>[e,[t+c,s,l(e)]]))}return{...d,roll:Math.sign(i)*90,rolls:m,hang:h,headDown:[-6,-14],neckUp:58,tail:wg.fours(e).tail}}};function E_(e){let t=xg(e),n=Cg(t),r=i_(t);return{stance:n,...wg[n](t),...a_(r)&&T_[n](t,r),...r&&{limbs:r}}}function e1({build:e,plan:t=E_(e),lift:n=0,yaw:r=0,pitch:i=0,tilt:a=0,sway:o=0}={}){let s=[],c=(e,t,n,{side:r=0,splay:i=0,twist:a=0,yawDeg:o=0,rollDeg:c=0,stretch:l=1,roll:u=0,suffix:d=r<0?`L`:`R`}={})=>{let f=rg[e]*l,[p,m,h,g]=[n*Th,o*Th,c*Th,a*Th],_=Math.sin(i*Th)*r,v=Math.cos(i*Th),y=[v*Math.cos(p)*Math.cos(m),v*Math.sin(p),_+v*Math.cos(p)*Math.sin(m)];u&&(y=s_(y,u));let b=t.map((e,t)=>e+f*y[t]),x={id:e+(r===0?``:d),bone:e,radius:og[e],length:f,mass:sg[e],start:t,end:b};if(e===`neck`||e===`skull`){let e=[-Math.sin(m),0,Math.cos(m)],t=[-Math.sin(p)*Math.cos(m),Math.cos(p),-Math.sin(p)*Math.sin(m)];x.lateral=e.map((e,n)=>e*Math.cos(h)+t[n]*Math.sin(h))}else g&&(x.lateral=[0,r*Math.sin(g),Math.cos(g)]);return u&&(x.lateral=s_(x.lateral??[0,0,1],u)),s.push(x),b},{spine:l,tail:u,arms:d,legs:f,tailStretch:p}=t,m=[0,t.height,0],h;if(t.hang){let e=c_(t);for(let t of e)s.push({...t,radius:og[t.bone],mass:sg[t.bone]});h=e[1].end}else h=c(`spineB`,c(`spineA`,m,l[0]),l[1]);c(`skull`,c(`neck`,h,gg(t.headDown[0],t.neckUp,n),{yawDeg:r*ug}),gg(t.headDown[1],i,n),{yawDeg:r,rollDeg:a});let[g,_]=yg(-.12142857142857143,0,l[0]),{roll:v}=t,y=t.hang?o1(t1(s[0]),[0,-.12142857142857143,0]):[m[0]+g,m[1]+_,0];u.reduce((e,[t,n,r],i)=>c(t,e,n,{yawDeg:r+o*[.3,.7,1][i],stretch:p,roll:v}),y);let b=(e,[t,n],r,i)=>{for(let a of[-1,1]){let o=[e[0]+t,e[1]+n,a*r];for(let[e,[t,n,r]]of Object.entries(i[a<0?0:1]))o=c(e,o,t,{side:a,splay:n,twist:r})}};if(t.hang){let e=l_(s);for(let n of Eg){let[r,i]=[n.endsWith(`L`)?-1:1,o_(n,t.limbs)],a=e[n];for(let[e,[o,s,l]]of Object.entries(t.hang[n]))a=c(e,a,o,{side:r,suffix:i,splay:s,twist:l,roll:t.rolls?.[n]})}}else b(m,yg(cg.along,cg.down,l[0]),cg.z,f),b(h,yg(-lg.back,lg.down,l[1]),lg.z,d);return{segments:s,spikes:dy(e).map(e=>{let{at:n,axis:r}=py(e,s,t);return{id:uy[e].spike,at:n,direction:r}})}}function t1({start:e,end:t,length:n,lateral:r=[0,0,1]}){let i=t.map((t,r)=>(t-e[r])/n),a=i1(i,r);return{origin:e,x:r1(a),y:i,z:i1(r1(a),i)}}var n1=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],r1=e=>e.map(t=>t/Math.hypot(...e)),i1=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],a1=({x:e,y:t,z:n},r)=>e.map((i,a)=>e[a]*r[0]+t[a]*r[1]+n[a]*r[2]),o1=(e,t)=>a1(e,t).map((t,n)=>t+e.origin[n]),s1=({origin:e,x:t,y:n,z:r},i)=>{let a=i.map((t,n)=>t-e[n]);return[n1(a,t),n1(a,n),n1(a,r)]};function c1(e,t,n,r=n,{scale:i=[1,1,1],k:a=.01,cut:o=!1,segment:s=0,run:c=0,aside:l=null}={}){if(l)return l1(e,t,n,r,{scale:i,k:a,cut:o,segment:s,run:c,aside:l});let[u,d,f]=t.map((t,n)=>(t-e[n])/i[n]),[p,m,h]=e,[g,_,v]=i.map(e=>1/e);return{a:e,b:t,ra:n,rb:r,scale:i,k:a,cut:o,segment:s,run:c,ax:p,ay:m,az:h,ex:u,ey:d,ez:f,ix:g,iy:_,iz:v,ee:1/(u*u+d*d+f*f||1),least:Math.min(...i),aside:null,squeeze:0}}function l1(e,t,n,r,{scale:i,aside:a,...o}){let s=1/i[2]-1,c=t.map((t,n)=>t-e[n]),l=n1(c,a)*s;return{...c1(e,e.map((e,t)=>e+c[t]+a[t]*l),n,r,o),b:t,scale:i,least:Math.min(...i),aside:a,squeeze:s}}var u1=({scale:e,aside:t},n)=>t?Math.sqrt(1+(e[2]**2-1)*t[n]**2):e[n];function d1(e,t,n={}){let r=Math.min(...t);return c1(e,e,r,r,{...n,scale:t.map(e=>e/r)})}var f1=(e,t)=>e.slice(1).map((n,r)=>c1(e[r].slice(0,3),n.slice(0,3),e[r][3],n[3],t)),p1=(e,t=.06)=>e.flatMap((n,r)=>{if(!r||r===e.length-1)return[n];let[i,a]=[e[r-1],e[r+1]].map(e=>n.map((r,i)=>gg(r,e[i],Math.min(.45,t/Math.hypot(e[0]-n[0],e[1]-n[1],e[2]-n[2])))));return[i,n.map((e,t)=>(i[t]+2*e+a[t])/4),a]}),m1=e=>[-1,1].flatMap(e);function h1(e,t,n,r,i){let a=(t-e.ax)*e.ix,o=(n-e.ay)*e.iy,s=(r-e.az)*e.iz;if(e.aside){let[t,n,r]=e.aside,i=(a*t+o*n+s*r)*e.squeeze;a+=t*i,o+=n*i,s+=r*i}let c=(a*e.ex+o*e.ey+s*e.ez)*e.ee;if(c=c<0?0:c>1?1:c,i)for(let t=0;t<3;t++)i[t]=e.a[t]+(e.b[t]-e.a[t])*c;let l=a-e.ex*c,u=o-e.ey*c,d=s-e.ez*c;return(Math.sqrt(l*l+u*u+d*d)-e.ra-(e.rb-e.ra)*c)*e.least}var g1=(e,t,n)=>{if(e-t>=n)return t;if(t-e>=n)return e;let r=n-Math.abs(e-t);return Math.min(e,t)-r*r*.25/n};function _1({origin:e,x:t,y:n,z:r},i,a,o){let[s,c,l]=[i-e[0],a-e[1],o-e[2]];return ah((s*n[0]+c*n[1]+l*n[2])*1e3,-(s*t[0]+c*t[1]+l*t[2])*1e3,(s*r[0]+c*r[1]+l*r[2])*1e3)*.001}function v1(e,t,n,r){let i=1/0;for(let a=0;a<e.length;a++){let{join:o,volumes:s,frame:c}=e[a];if(c){let e=_1(c,t,n,r);i=i===1/0?e:g1(i,e,o);continue}let l=1/0,u=1/0;for(let e=0;e<s.length;e++){let i=s[e],a=h1(i,t,n,r);i.run&&(a=Math.min(u,a),(u=e+1<s.length&&s[e+1].run===i.run?a:1/0)!==1/0)||(l=i.cut?-g1(-l,a,i.k):l===1/0?a:g1(l,a,i.k))}l!==1/0&&(i=i===1/0?l:g1(i,l,o))}return i}var y1=16,b1=4;function x1(e,t){let n=[1/0,1/0,1/0],r=[-1/0,-1/0,-1/0],i=0;for(let{join:a,volumes:o}of e)for(let e of o)if(i=Math.max(i,e.k,a),!e.cut)for(let[i,a]of[[e.a,e.ra],[e.b,e.rb]])for(let o=0;o<3;o++)n[o]=Math.min(n[o],i[o]-a*u1(e,o)-t*3),r[o]=Math.max(r[o],i[o]+a*u1(e,o)+t*3);for(let e=0;e<3;e++)[n[e],r[e]]=[n[e]-i*.3,r[e]+i*.3];let a=n.map((e,n)=>Math.ceil((r[n]-e)/t/y1)*y1),[o,s,c]=a,l=o*s,u=new Float32Array(l*c),d=[],f=e=>n[0]+e*t,p=e=>n[1]+e*t,m=e=>n[2]+e*t;function h(e,n,r,i,a){let c=(i-1)/2,[l,g,_]=[f(e+c),p(n+c),m(r+c)],v=c*t*Math.sqrt(3)+t*1.5,y=v1(a,l,g,_);if(Math.abs(y)>v){for(let t=r;t<r+i;t++)for(let r=n;r<n+i;r++){let n=e+o*(r+s*t);u.fill(y,n,n+i)}return}let b=[];for(let{join:e,widest:n,volumes:r,frame:i}of a){if(i&&_1(i,l,g,_)>v+n+t)continue;let a=i?r:r.filter(e=>h1(e,l,g,_)<v+n+t);a.length&&b.push({join:e,widest:n,volumes:a,...i&&{frame:i}})}if(i>b1){let t=i/2;for(let i=0;i<8;i++)h(e+(i&1)*t,n+(i>>1&1)*t,r+(i>>2)*t,t,b)}else{d.push([e,n,r,b]);for(let t=r;t<r+i;t++)for(let r=n;r<n+i;r++){let n=o*(r+s*t);for(let a=e;a<e+i;a++)u[n+a]=v1(b,f(a),p(r),m(t))}}}let g=e.map(e=>({...e,widest:e.volumes.reduce((e,t)=>Math.max(e,t.k),e.join)}));for(let e=0;e<c;e+=y1)for(let t=0;t<s;t+=y1)for(let n=0;n<o;n+=y1)h(n,t,e,y1,g);return{values:u,active:d,min:n,n:a}}var S1=[0,1,2,3,4,5,6,7].map(e=>[e&1,e>>1&1,e>>2]);function C1(e,t,n,r,i){let a=v1(e,t+i,n-i,r-i),o=v1(e,t-i,n-i,r+i),s=v1(e,t-i,n+i,r-i),c=v1(e,t+i,n+i,r+i),l=[a-o-s+c,s+c-a-o,o+c-a-s],u=Math.hypot(...l)||1;return[l[0]/u,l[1]/u,l[2]/u]}var w1=8;function T1(e,t,n=null){let{values:r,active:i,min:a,n:[o,s,c]}=x1(e,t),l=o*s,u=e=>a[0]+e*t,d=e=>a[1]+e*t,f=e=>a[2]+e*t,p=new Map,m=[];if(n)for(let[e,a,h,g]of i)for(let i=h;i<Math.min(c-1,h+b1);i++)for(let c=a;c<Math.min(s-1,a+b1);c++)for(let a=e;a<Math.min(o-1,e+b1);a++){if(Math.abs(r[a+o*c+l*i])>t*2.6||!n(u(a+.5),d(c+.5),f(i+.5)))continue;let e=new Int32Array(w1**3),s=(r,o,l,p)=>{let h=p/2/w1,[_,v,y]=[u(a+r/w1+h),d(c+o/w1+h),f(i+l/w1+h)];if(p>1&&w1/p<2**n(_,v,y)&&Math.abs(v1(g,_,v,y))<h*t*2.6){for(let[e,t,n]of S1)s(r+e*p/2,o+t*p/2,l+n*p/2,p/2);return!0}if(p===w1)return!1;m.push({i:a*w1+r,j:c*w1+o,k:i*w1+l,size:p,local:g,sum:[0,0,0],count:0,vertex:-1,corners:null});for(let t=l;t<l+p;t++)for(let n=o;n<o+p;n++)for(let i=r;i<r+p;i++)e[i+w1*(n+w1*t)]=m.length;return!0};s(0,0,0,w1)&&p.set(a+o*c+l*i,e)}let h=new Int32Array(r.length).fill(-1),g=[],_=[],v=[0,1,o,o+1,l,l+1,l+o,l+o+1],y=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],b=[];for(let[e,n,a,m]of i)for(let i=Math.max(0,a-1);i<Math.min(c-1,a+b1);i++)for(let a=Math.max(0,n-1);a<Math.min(s-1,n+b1);a++)for(let n=Math.max(0,e-1);n<Math.min(o-1,e+b1);n++){let e=n+o*a+l*i;if(h[e]>=0||p.has(e))continue;let s=0;for(let t=0;t<8;t++)r[e+v[t]]<0&&s++;if(s===0||s===8)continue;let[c,x,S,C]=[0,0,0,0];for(let[t,n]of y){let i=r[e+v[t]],a=r[e+v[n]];if(i<0==a<0)continue;let o=i/(i-a);c+=(t&1)+((n&1)-(t&1))*o,x+=(t>>1&1)+((n>>1&1)-(t>>1&1))*o,S+=(t>>2)+((n>>2)-(t>>2))*o,C++}let[w,T,E]=[u(n+c/C),d(a+x/C),f(i+S/C)];h[e]=g.length/3,b.push(e),g.push(w,T,E),_.push(...C1(m,w,T,E,t*.3))}let x=[],S=(e,t,n,r,i)=>i?x.push(e,n,t,e,r,n):x.push(e,t,n,e,n,r),C=new Uint8Array(p.size?r.length:0);for(let e of p.keys())C[e]=1;let w=p.size?(e,t,n,r)=>!(C[e]||C[t]||C[n]||C[r]):()=>!0;for(let e of b){let t=r[e]<0;t!==r[e+1]<0&&w(e-o-l,e-l,e,e-o)&&S(h[e-o-l],h[e-l],h[e],h[e-o],!t),t!==r[e+o]<0&&w(e-1-l,e-1,e,e-l)&&S(h[e-1-l],h[e-1],h[e],h[e-l],!t),t!==r[e+l]<0&&w(e-1-o,e-o,e,e-1)&&S(h[e-1-o],h[e-o],h[e],h[e-1],!t)}return p.size&&function(){let e=new Map,n=m.reduce((e,t)=>[Math.min(e[0],t.i),Math.min(e[1],t.j),Math.min(e[2],t.k)],[1/0,1/0,1/0]),i=(t,i,a,c)=>{if(t%w1===0&&i%w1===0&&a%w1===0)return r[t/w1+o*(i/w1+s*a/w1)];let l=t-n[0]+1024*(i-n[1]+1024*(a-n[2])),p=e.get(l);return p===void 0&&e.set(l,p=v1(c,u(t/w1),d(i/w1),f(a/w1))),p},a=new Map,c=(e,t,n)=>{let r=(e>>3)+o*((t>>3)+s*(n>>3)),i=p.get(r);return i?m[i[(e&7)+w1*((t&7)+w1*(n&7))]-1]:(a.has(r)||a.set(r,{size:w1,sum:[0,0,0],count:0,vertex:h[r],own:h[r]>=0}),a.get(r))},l=[[-1,-1],[0,-1],[0,0],[-1,0]],v=[];for(let e of m){let{size:t,local:n}=e,r=new Float64Array(8),a=0;for(let o=0;o<8;o++)r[o]=i(e.i+(o&1)*t,e.j+(o>>1&1)*t,e.k+(o>>2)*t,n),r[o]<0&&a++;if(a===0||a===8)continue;e.corners=r;let o=[e.i,e.j,e.k];for(let i=0;i<12;i++){let a=i>>2,[s,p]=[(a+1)%3,(a+2)%3],m=[0,0,0];[m[s],m[p]]=[i&1,i>>1&1];let h=m[0]+2*m[1]+4*m[2],[g,_]=[r[h],r[h+(1<<a)]];if(g<0==_<0)continue;let y=o.map((e,n)=>e+m[n]*t),b=l.map(([e,t])=>{let n=y.slice();return n[s]+=e,n[p]+=t,c(...n)});if(b.some(e=>e.size<t)||b.find(e=>e.size===t)!==e)continue;y[a]+=t*g/(g-_);let x=[u(y[0]/w1),d(y[1]/w1),f(y[2]/w1)];for(let e of new Set(b))if(!e.own){e.count++;for(let t=0;t<3;t++)e.sum[t]+=x[t];e.local??=n}v.push([b,g>=0])}}for(let e of[...m,...a.values()]){if(e.own||!e.count)continue;let n=e.sum.map(t=>t/e.count),r=t*e.size/w1,{corners:i}=e,a=i&&r1([0,1,2].map(e=>i.reduce((t,n,r)=>t+(r&1<<e?n:-n),0)));for(let t=0;a&&t<2;t++){let t=_g(v1(e.local,...n),-r*.5,r*.5);for(let e=0;e<3;e++)n[e]-=a[e]*t}let o=C1(e.local,...n,r*.4);e.vertex=g.length/3,g.push(...n),_.push(...o)}let y=(e,t)=>(g[e*3]-g[t*3])**2+(g[e*3+1]-g[t*3+1])**2+(g[e*3+2]-g[t*3+2])**2;for(let[e,t]of v){let n=e.map(e=>e.vertex),r=n.filter((e,t)=>e!==n[(t+1)%4]);t&&r.reverse(),r.length===4&&y(r[1],r[3])<y(r[0],r[2])&&r.push(r.shift());for(let e=2;e<r.length;e++)x.push(r[0],r[e-1],r[e])}}(),{position:new Float32Array(g),normal:new Float32Array(_),index:new Uint32Array(x)}}var E1=[{join:.004,volumes:[d1([.085,.045,0],[.086,.069,.069],{k:.02}),d1([.115,.044,0],[.061,.058,.056],{k:.02}),d1([.055,.03,0],[.055,.05,.058],{k:.02}),...m1(e=>[c1([.167,.034,e*.012],[.155,.035,e*.042],.0085,.0068),c1([.154,.033,e*.044],[.146,-.004,e*.049],.006,.008),c1([.146,-.008,e*.048],[.155,-.019,e*.029],.01,.0095),c1([.076,0,e*.049],[.082,-.026,e*.045],.011,.006)]),c1([.139,-.007,0],[.142,-.031,0],.026,.023),...m1(e=>f1([[.163,-.037,0,.0085],[.155,-.037,e*.017,.0085],[.13,-.036,e*.027,.008]],{k:.008})),c1([.166,.024,0],[.177,.005,0],.0072,.0052,{k:.006}),...m1(e=>[c1([.18,.013,e*.031],[.133,.01,e*.02],.018,.009,{cut:!0,k:.005}),d1([.13,.002,e*.07],[.022,.026,.017],{cut:!0,k:.01}),c1([.185,-.018,e*.0055],[.15,-.017,e*.004],.0072,.005,{cut:!0,k:.003})]),c1([.19,-.007,0],[.15,-.009,0],.0082,.006,{cut:!0,k:.003}),...m1(e=>f1([[.147,-.009,e*.05,.0062],[.134,-.009,e*.059,.0045],[.112,-.008,e*.0635,.004],[.09,-.003,e*.06,.005]],{k:.005}))]},{join:.001,volumes:m1(e=>[...f1([[.16,-.081,0,.0115],[.151,-.078,e*.019,.0105],[.092,-.053,e*.0415,.0095]],{k:.008}),c1([.092,-.053,e*.0415],[.084,-.013,e*.05],.0095,.0062,{scale:[1.35,1,.8],k:.008}),c1([.102,-.047,e*.044],[.107,-.013,e*.048],.0085,.0045,{k:.008}),...f1([[.159,-.068,0,.008],[.151,-.068,e*.017,.008],[.122,-.062,e*.029,.008]],{k:.008})])}];function e0(e){let t=T1(E1,e);for(let e=0;e<t.position.length;e+=3){let n=wh([...t.position.subarray(e,e+3)].map(e=>e*1e3));t.position.set(n.map(e=>e/1e3),e)}return t}var t0=[{join:.004,volumes:[c1([-.005,0,0],[-.06,.022,0],.02,.014,{scale:[1,1,2.3],k:.012}),c1([-.06,.022,0],[-.12142857142857143,.004,0],.013,.008,{scale:[1,1,1.5],k:.012}),...m1(e=>{let t=[-.072,-.045,e*.082],n=[[0,-.078,.124],[.022,-.062,.134],[.037,-.04,.139],[.043,-.016,.135],[.038,.006,.12],[.024,.024,.095],[.002,.036,.066]].map(([t,n,r])=>[t,n,r*e]);return[...n.map(e=>c1(t,e,.013,.0055,{k:.018})),...n.slice(1).map((e,t)=>c1(n[t],e,.0075,.0075,{k:.008})),c1([.002,.03,e*.062],[-.03,.014,e*.04],.014,.012,{k:.012}),c1(t,[-.142,-.022,e*.062],.02,.016,{k:.01}),c1(t,[-.098,-.093,e*.012],.014,.0105,{k:.01}),c1([-.142,-.024,e*.062],[-.122,-.09,e*.011],.011,.0085,{k:.008}),d1([-.075,-.045,e*.108],[.024,.024,.024],{cut:!0,k:.004})]})]}],n0=[rg.spineB-lg.back,-lg.down,lg.z],r0=[{join:.004,volumes:m1(e=>{let[t,n,r]=n0,i=[t-.006,n+.022,e*(r-.022)],a=[[t+.012,-.012,.075],[t-.025,-.002,.079],[t-.062,0,.086],[t-.1,-.01,.098],[t-.132,-.028,.112]].map(([t,n,r])=>[t,n,r*e]);return[...a.map(e=>c1(i,e,.009,.0045,{k:.016})),...a.slice(1).map((e,t)=>c1(a[t],e,.005,.005,{k:.006})),c1(i,[t,n+.008,e*(r-.017)],.013,.014),...f1([[t-.022,-.004,e*.086,.005],[t-.02,n+.05,e*(r+.002),.007],[t+.012,n+.035,e*(r+.018),.009]],{k:.006}),c1(i,[t+.032,n+.002,e*(r-.03)],.008,.006,{k:.006}),...f1([[t+.018,n+.032,e*(r+.012),.0075],[t+.032,n+.014,e*.105,.006],[t+.03,n+.002,e*.06,.006],[t+.018,n+.008,e*.022,.009]],{k:.004})]})}],i0=[{join:.004,volumes:[c1([.242,-.102,0],[.206,-.122,0],.0085,.007,{scale:[1,1,3],k:.006}),c1([.2,-.125,0],[.112,-.156,0],.0065,.0065,{scale:[1,1,2.6],k:.006}),c1([.112,-.156,0],[.086,-.158,0],.006,.004,{k:.006})]}],a0=rg,o0={femur:[{join:.004,volumes:[d1([0,0,0],[.0225,.0225,.0225],{k:.005}),c1([0,.006,.006],[.002,.03,.04],.0125,.015,{k:.008}),c1([.004,.012,.05],[0,.06,.044],.014,.016),...f1([[0,.05,.042,.0155],[-.012,a0.femur*.45,.026,.0128],[-.002,a0.femur-.07,.008,.0145],[0,a0.femur-.03,0,.022]],{k:.012}),...m1(e=>[c1([-.004,a0.femur-.018,e*.021],[.012,a0.femur-.008,e*.022],.018,.018,{k:.008})])]},{join:.001,volumes:[d1([-.031,a0.femur+.02,0],[.012,.017,.019])]}],tibia:[{join:.004,volumes:[...m1(e=>[d1([.001,.018,e*.02],[.021,.012,.018])]),...f1([[0,.026,0,.02],[-.006,.08,-.002,.0145],[-.003,a0.tibia*.6,-.004,.0112],[0,a0.tibia-.03,-.004,.0135],[0,a0.tibia-.012,-.004,.0175]],{k:.012}),c1([0,a0.tibia-.02,-.018],[0,a0.tibia+.008,-.023],.009,.007,{k:.008})]},{join:.001,volumes:f1([[.012,.03,.034,.0095],[.012,.06,.034,.006],[.01,a0.tibia*.6,.029,.0055],[.004,a0.tibia-.03,.023,.0065],[.004,a0.tibia+.012,.026,.0085]],{k:.004})}],foot:[{join:.002,volumes:[d1([.004,.006,0],[.02,.022,.019],{k:.006}),c1([.028,.016,.006],[.058,-.012,.004],.016,.0185,{k:.01})]},{join:.001,volumes:[d1([.004,.036,-.011],[.013,.012,.016],{k:.003}),d1([.022,.042,.014],[.012,.018,.012],{k:.003}),d1([.004,.056,-.018],[.012,.011,.0095],{k:.003}),d1([.003,.055,-.002],[.012,.01,.0085],{k:.003})]}],humerus:[{join:.004,volumes:[d1([0,0,-.002],[.0225,.0225,.0225],{k:.006}),c1([-.01,.006,.013],[-.004,.035,.008],.013,.012),...f1([[0,.012,.003,.018],[0,.06,.004,.0128],[0,a0.humerus*.55,.002,.0108],[0,a0.humerus-.045,0,.0115],[0,a0.humerus-.018,0,.012]],{k:.01}),c1([0,a0.humerus-.018,-.027],[0,a0.humerus-.016,.022],.0085,.0085,{k:.012}),c1([-.002,a0.humerus-.002,-.014],[-.002,a0.humerus-.002,.015],.0115,.0105,{k:.006})]}],forearm:[{join:.001,volumes:f1([[.017,-.012,-.006,.0115],[.012,.03,-.008,.0105],[.008,a0.forearm*.5,.009,.0068],[.002,a0.forearm-.012,.015,.0062]],{k:.006})},{join:.001,volumes:f1([[-.004,.014,.014,.0105],[-.002,.035,.013,.0068],[-.008,a0.forearm*.5,-.012,.0078],[-.002,a0.forearm-.03,-.012,.0095],[0,a0.forearm-.01,-.01,.0135]],{k:.006})}],hand:[{join:.001,volumes:[[.008,-.013],[.007,0],[.009,.012],[.023,-.016],[.022,-.005],[.023,.006],[.021,.016]].map(([e,t])=>d1([0,e,t],[.0085,.0078,.0068],{k:.001}))}]},s0=[[-.014,-.027,1,.088,-9,.0062,.0098],[-.004,-.007,1.02,a0.fingers,-1,.0064,.01],[.006,.013,.97,.09,7,.006,.0096],[.015,.031,.9,.072,16,.0054,.0086]],c0=[[-.018,-.029,.98,.056,3,.0088,.0132],[-.005,-.01,1.03,.05,1,.0056,.0098],[.004,.006,1,.046,3,.0052,.0094],[.014,.02,.94,.041,6,.005,.0092],[.02,.032,.86,.036,10,.005,.009]],l0=[[0,.018,-.018,.0078],[.004,.046,-.04,.0072],[-.002,.073,-.053,.0064],[-.008,.094,-.056,.005]],u0={fingers:`hand`,toes:`foot`};function d0(e,t,n){let r=t=>t1(e.find(e=>e.id===t+n)),i=n.endsWith(`L`)?-1:1,[a,o]=[r(u0[t]),r(t)],s=t===`toes`?.066:.031;return(t===`toes`?c0:s0).map(([e,n,r,c,l,u,d],f)=>{let p=o1(a,[t===`toes`?.006:0,s,i*e]),m=o1(a,[0,a0[u0[t]]*r,i*n]),[h,g]=[Math.cos(l*Th),i*Math.sin(l*Th)],[,_,v]=s1(o,m),y=t===`toes`?.004:.011;return{root:p,joints:[m,...(t===`toes`&&f===0?[[.55,y],[1,0]]:[[.48,y],[.78,y*.45],[1,0]]).map(([e,t])=>o1(o,[-t,_+c*e*h,v+c*e*g]))],boneRadius:u,skinRadius:d}})}var f0=(e,t)=>{let n=t1(e.find(e=>e.id===`hand${t}`));return l0.map(([e,r,i])=>o1(n,[e,r,t.endsWith(`L`)?-i:i]))},p0={lift:1,pitch:0};function m0(e){let t=E_(e),{segments:n}=e1({...p0,build:e,plan:t}),r=e=>n.findIndex(t=>t.id===e),i=e=>n[r(e)],a=e=>{let t=t1(i(e)),n=e.endsWith(`L`)?-1:1;return(e,r,i=0)=>o1(t,[e,r,i*n])},o=(e,[t,n,r])=>o1(t1(i(e)),[-n,t,r]),s=(e,t)=>o1(t1(i(e)),[-t,0,0]),c=(e,t,n,a,s,c,l=.045)=>c1(o(e,t),o(e,n),a,s,{scale:[1,1,c],k:l,segment:r(e),aside:i(e).lateral}),l=[],u=c1(o(`skull`,[.108,-.06,0]),o(`neck`,[.02,-.03,0]),.026,.036,{k:.04,segment:r(`neck`)}),d=[c(`spineA`,[-.09,-.036,0],[.01,-.03,0],.084,.084,1.86),c(`spineA`,[.03,-.038,0],[.17,-.05,0],.095,.11,1.36),c(`spineB`,[.02,-.055,0],[.2,-.055,0],.122,.101,1.28),c(`spineA`,[-.08,-.046,0],[-.1514285714285714,-.05,0],.1,.104,1.36,.06),...f1(p1([[...o(`spineA`,[-.12142857142857143,-.044,0]),.113],[...s(`tailB`,.016),.08],[...s(`tailC`,.002),.047],[...i(`tailC`).end,.014]]),{scale:[1,1,1.06],k:.05,run:1}).map((e,t)=>({...e,segment:r([`tailA`,`tailA`,`tailB`,`tailB`,`tailB`,`tailC`,`tailC`][t])})),c1(i(`neck`).start,i(`neck`).end,.064,.056,{k:.05,segment:r(`neck`)}),u],f=(e,t,n,i=.012)=>({...c1(e,e,t,t,{k:i,segment:r(n)}),knob:!0});for(let[e,t,n,r]of[[`spineA`,.02,.165,5],[`spineB`,.015,.255,8]])for(let i=0;i<r;i++){let a=gg(t,n,i/(r-1)),[s,c]=[0,.2];for(let t=0;t<14;t++){let t=(s+c)/2;v1([{join:.03,volumes:d.slice(0,7)}],...o(e,[a,t,0]))<0?s=t:c=t}l.push(f(o(e,[a,s-.0075,0]),.012,e,.02))}d.push(...l);for(let e of[-1,1]){let[t,n]=[o(`skull`,[.07,-.03,e*.05]),o(`spineB`,[a0.spineB,-.085,e*.012])],i=o(`neck`,[a0.neck*.45,-.012,0]),a=[0,.2,.4,.6,.8,1].map(e=>{let r=r1(t.map((t,r)=>gg(t,n[r],e)).map((e,t)=>e-i[t])),[a,o]=[0,.2];for(let e=0;e<14;e++){let e=(a+o)/2;v1([{join:.03,volumes:d.slice(0,7)}],...i.map((t,n)=>t+r[n]*e))<0?a=e:o=e}return[...i.map((e,t)=>e+r[t]*(a-.0045)),gg(.0115,.0085,e)]});d.push(...f1(a,{k:.018,segment:r(`neck`),run:-e-2}))}let p=(e,t,n)=>{let[r,a,o]=(e===`leg`?[`femur`,`tibia`,`foot`]:[`humerus`,`forearm`,`hand`]).map(e=>e+t),[s,c,l]=[r,a,o].map(e=>t1(i(e))),u=c.y.map((e,t)=>e-s.y[t]),d=Math.hypot(...u)>.14?r1(u).map(e=>-e):s.x.map(e=>-e),p=(e,...t)=>e.map((e,n)=>e+t.reduce((e,[t,r])=>e+t[n]*r,0)),[m,h]=[i(a).start,i(o).start];return e===`leg`?[f(p(m,[d,.034],[s.y,-.004]),.027,r),...[-1,1].map(e=>f(p(h,[c.z,e*.0265],[c.y,e===n?-.002:-.014],[c.x,e===n?.004:-.004]),.0135,a,.014))]:[f(p(m,[d,.031],[c.y,.004]),.0145,a,.016),f(p(h,[l.z,n*.0235],[c.y,-.012],[l.x,-.014]),.0095,a,.01)]},m=[],h=1;for(let e of[`L`,`R`]){let i=e===`L`?-1:1,o=(e,t,...n)=>{let i=a(e);return f1(n.map(([e,t,n,r])=>[...i(e,t,r),n]),{k:t,segment:r(e),run:++h})},s=e=>[...o(`femur${e}`,.04,[0,0,.086],[-.006,a0.femur*.5,.072],[-.004,a0.femur-.01,.052]),...o(`tibia${e}`,.02,[-.004,.004,.053],[.012,a0.tibia*.3,.05],[.004,a0.tibia*.75,.034,.003],[.004,a0.tibia,.036,.002])],l=e=>[...o(`humerus${e}`,.035,[0,0,.054],[0,a0.humerus*.5,.044],[.002,a0.humerus,.04]),...o(`forearm${e}`,.02,[.004,0,.041],[.002,a0.forearm*.3,.041],[0,a0.forearm,.0305])],[u,f]=[`hip`,`shoulder`].map(n=>({kind:t.limbs?.[n+e]??e_[n+e],end:o_(n+e,t.limbs)})),g=({kind:e,end:t})=>e===`leg`?s(t):l(t),_=f.kind===`leg`?[.066,.078]:[.055,.052];d.push(c(`spineB`,[a0.spineB-lg.back-.01,.006,i*.086],[a0.spineB-lg.back-.115,-.008,i*.09],.031,.026,1,.06),c(`spineB`,[.205,-.03,i*.055],[a0.spineB-lg.back,-lg.down+.012,i*(lg.z-.004)],..._,1),...g(u),...g(f),...[u,f].flatMap(({kind:e,end:t})=>p(e,t,i)));let v=(e,t,i,a)=>{for(let{root:o,joints:s,skinRadius:c}of d0(n,t,i))e.push(c1(o,s[0],a+.002,a,{k:.012,segment:r(u0[t]+i)})),s.slice(1).forEach((n,a)=>e.push(c1(s[a],n,a?c:c+.001,c-a*5e-4,{k:.006,segment:r(t+i)})));return{join:.02,volumes:e}},y=e=>{let t=[...o(`hand${e}`,.012,[0,0,.0285],[0,.03,.021])],i=f0(n,e);return[.0145,.0128,.0116].forEach((n,a)=>t.push(c1(i[a],i[a+1],n,n-.0015,{k:.01,segment:r(`hand${e}`)}))),v(t,`fingers`,e,.0125)},b=e=>v([...o(`foot${e}`,.02,[.004,.004,.035],[.051,-.009,.0325]),...o(`foot${e}`,.02,[.002,.01,.034],[.012,.045,.03,.003],[.006,.075,.025])],`toes`,e,.0155);m.push(...[f,u].map(({kind:e,end:t})=>e===`leg`?b(t):y(t)))}let g={segment:r(`skull`)},_=e=>o(`skull`,e),v=(e,t)=>d1(_(e),t,g),y=(e,t,n,r)=>c1(_(e),_(t),n,r,g),b=[v([.085,.046,0],[.095,.078,.076]),y([.124,-.002,0],[.128,-.055,0],.052,.046),y([.13,-.078,0],[.06,-.05,0],.032,.04),y([.158,-.082,0],[.15,-.055,0],.0215,.026),y([.173,.02,0],[.19,-.016,0],.0095,.0125),...m1(e=>[y([.147,-.01,e*.05],[.104,-.008,e*.056],.02,.0155),y([.152,-.082,e*.014],[.088,-.06,e*.043],.0195,.0178),v([.066,0,e*.076],[.024,.036,.018])])],x=dy(e).map(e=>{let{at:i,axis:a}=py(e,n,t),o=e=>i.map((t,n)=>t+a[n]*e),{join:s,wide:c,below:l,aside:u=1}={...ly,...uy[e]};return{join:s,volumes:[c1(o(-l),o(ly.above),c,c-.002,{scale:[1,a[1]>.9?.6:1,u],segment:r(fy(e,t))})]}}),S=e=>{let t=([t,n,r],i)=>[t,Math.max(n,i*u1(e,1)+h0),r];return e.cut?e:{...c1(t(e.a,e.ra),t(e.b,e.rb),e.ra,e.rb,e),knob:e.knob}};return[{join:.03,volumes:d},{join:g0,volumes:b,frame:t1(i(`skull`))},...m,...x].map(e=>({...e,volumes:e.volumes.map(S)}))}var h0=.0015,g0=.022,_0=.022,v0=.05,y0=.07,b0=.034,x0=[.009,.021],S0=.04;function C0({position:e,normal:t},n,r){let[,...i]=r,a=S0*Math.sqrt(.75)+2*x0[1]+.06,o=new Map,s=(e,t,n)=>{let s=[e,t,n].map(e=>Math.floor(e/S0)),c=s.join();if(!o.has(c)){let[e,t,n]=s.map(e=>(e+.5)*S0),l=r=>r.map(r=>({...r,volumes:r.volumes.filter(r=>h1(r,e,t,n)<a)})).filter(({volumes:e})=>e.length);o.set(c,[l(r),l(i)])}return o.get(c)};for(let r=0;r<e.length;r+=3){if(!n[r/3])continue;let[i,a,o]=[e[r],e[r+1],e[r+2]],[c,l]=s(i,a,o),u=l.length?_g(v1(l,i,a,o)/.045,.25,1):1,[d,f,p]=[0,0,0];for(let e of x0){let t=e*u,n=v1(c,i+t,a,o)-v1(c,i-t,a,o),r=v1(c,i,a+t,o)-v1(c,i,a-t,o),s=v1(c,i,a,o+t)-v1(c,i,a,o-t),l=Math.hypot(n,r,s)||1;d+=n/l,f+=r/l,p+=s/l}let m=Math.hypot(d,f,p)||1;t[r]=d/m,t[r+1]=f/m,t[r+2]=p/m}}function w0(e){let{frame:t}=e.find(e=>e.frame);return(...e)=>{let[n,r,i]=s1(t,e);return sh(r*1e3,-n*1e3,i*1e3)}}var T0=.03;function E0(e,t){let n=T1(e,t,w0(e));for(let e=1;e<n.position.length;e+=3)n.position[e]=Math.max(n.position[e],h0);let r=e.flatMap(e=>e.volumes).filter(e=>!e.cut&&!e.knob),i=n.position.length/3,a=new Float32Array(i*3),o=new Uint16Array(i*4),s=new Float32Array(i*4),c=Math.max(...r.map(e=>e.segment))+1,l=e[1].volumes[0].segment,{frame:u}=e[1],d=l-2,f=new Set(e[0].volumes),p=new Uint8Array(i),m=new Float64Array(c),h=[0,0,0],g=new Map,_=(e,t,n)=>{let i=[e,t,n].map(e=>Math.floor(e/T0)),a=(i[0]*1024+i[1])*1024+i[2],o=g.get(a);if(!o){let e=r.map(e=>h1(e,...i.map(e=>(e+.5)*T0)));m.fill(1/0),r.forEach((t,n)=>{m[t.segment]=Math.min(m[t.segment],e[n])}),g.set(a,o=r.filter((t,n)=>e[n]<=m[t.segment]+T0*Math.sqrt(3)));let[t,n,s]=s1(u,i.map(e=>(e+.5)*T0));o.bone=E1.map(({join:e,volumes:r})=>({join:e,volumes:r.filter(e=>h1(e,n,-t,s)<.064)}))}return o};for(let e=0;e<i;e++){let[t,r,i]=[n.position[e*3],n.position[e*3+1],n.position[e*3+2]],g=_(t,r,i);m.fill(1/0);let v=null,y=1/0;for(let e of g){let n=h1(e,t,r,i);n<m[e.segment]&&(m[e.segment]=n),n<y&&([y,v]=[n,e])}if(h1(v,t,r,i,h),v.segment===l){let[n,o,s]=s1(u,[t,r,i]),c=Math.min(1,Math.min(b0,v1(g.bone,o,-n,s)*1.15+.005)/Math.hypot(t-h[0],r-h[1],i-h[2]));a.set([gg(t,h[0],c),gg(r,h[1],c),gg(i,h[2],c)],e*3)}else a.set(h,e*3);p[e]=+!!f.has(v),m[l]-=v0*(1-vg(0,.035,m[l])),m[d]-=y0*(1-vg(0,.035,m[d])),y=Math.min(y,m[l],m[d]);let b=0;for(let t=0;t<4;t++){let n=0;for(let e=1;e<c;e++)m[e]<m[n]&&(n=e);let r=Math.exp((y-m[n])/_0);m[n]=1/0,o[e*4+t]=n,s[e*4+t]=r,b+=r}for(let t=0;t<4;t++)s[e*4+t]/=b;if(v.segment!==l)continue;let[x,S,C]=s1(u,[t,r,i]),[w,T]=im(S*1e3,-x*1e3,C*1e3);if(w+T<.004)continue;let E=Math.max(w,T);for(let t=0;t<3;t++)s[e*4+t]*=(1-E)/(1-s[e*4+3]);o[e*4+3]=c+(C<0?0:2)+(w>=T?0:1),s[e*4+3]=E}return C0(n,p,e),{...n,core:a,skinIndex:o,skinWeight:s}}var ev=e=>JSON.stringify([E_(e),dy(e)]),tv=[[.05,.4],[.14,.35],[.28,.25]],nv=58*Th,rv=[[0,0,1,.28],...[[1,0],[-1,0],[0,1],[0,-1]].map(([e,t])=>[e*Math.sin(nv),t*Math.sin(nv),Math.cos(nv),.18])],iv=.08,av=.03,ov=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];function sv({position:e,normal:t},n){let r=[{join:n[0].join,volumes:n[0].volumes.filter(e=>!e.knob)},{join:n[1].join,volumes:[n[1].volumes[0]]}],i=new Map,a=e=>{let t=e.map(e=>Math.floor(e/iv)),n=(t[0]*1024+t[1])*1024+t[2];if(!i.has(n)){let[e,a,o]=t.map(e=>(e+.5)*iv),s=r.map(({volumes:t})=>t.map(t=>h1(t,e,a,o)));i.set(n,tv.map(([e])=>{let t=Math.min(2*e,.35)+iv*Math.sqrt(.75)+.03;return r.map(({join:e,volumes:n},r)=>({join:e,volumes:n.filter((e,n)=>s[r][n]<t)})).filter(({volumes:e})=>e.length)}))}return i.get(n)},{frame:o}=n[1],s=new Map,c=(e,t,n)=>{let r=(e*1024+t)*1024+n,i=s.get(r);return i||s.set(r,i=ov.map(r=>u([e*av,t*av,n*av],r))),i},l=(e,t)=>{let n=e.map(e=>Math.floor(e/av)),r=e.map((e,t)=>e/av-n[t]),i=0;for(let e of S1){let a=e.reduce((e,t,n)=>e*(t?r[n]:1-r[n]),1),o=c(n[0]+e[0],n[1]+e[1],n[2]+e[2]);for(let e=0;e<3;e++)i+=a*t[e]*t[e]*o[e*2+ +(t[e]<0)]}return i};return new Float32Array(e.length/3).map((n,r)=>{let i=[e[r*3],e[r*3+1],e[r*3+2]],a=[t[r*3],t[r*3+1],t[r*3+2]],s=1-vg(5e-4,.02,_1(o,...i));return 1-(s>=1?l(i,a):s<=0?u(i,a):gg(u(i,a),l(i,a),s))});function u([e,t,n],r){let i=r1(i1(r,Math.abs(r[1])<.7?[0,1,0]:[1,0,0])),o=i1(r,i),s=a([e,t,n]),c=0;for(let[a,l,u,d]of rv){let f=r[0]*u+i[0]*a+o[0]*l,p=r[1]*u+i[1]*a+o[1]*l,m=r[2]*u+i[2]*a+o[2]*l;for(let r=0;r<tv.length;r++){let[i,a]=tv[r],o=v1(s[r],e+f*i,t+p*i,n+m*i)/(i*u);o<1&&(c+=d*a*(1-Math.max(0,o)))}}return c}}var cv={size:48,clouds:{cells:8,steepest:2.4},cells:{cells:10,steepest:5}};function lv(e,{cells:t,steepest:n}){let{size:r}=cv,i=new Uint8ClampedArray(r**3*4),a=127.5*r/t/2/n,o=Int32Array.from({length:r+2},(e,t)=>(t+r-1)%r);for(let t=0,n=0;t<r;t++){let[s,c]=[o[t]*r*r,o[t+2]*r*r];for(let l=0;l<r;l++){let[u,d]=[o[l]*r,o[l+2]*r];for(let f=0;f<r;f++,n+=4){let p=t*r*r+l*r;i[n]=127.5+a*(e[p+o[f+2]]-e[p+o[f]]),i[n+1]=127.5+a*(e[t*r*r+d+f]-e[t*r*r+u+f]),i[n+2]=127.5+a*(e[c+l*r+f]-e[s+l*r+f]),i[n+3]=255*e[p+f]}}}return new Uint8Array(i.buffer)}var uv=null;function dv(){if(uv)return uv;let{size:e}=cv,t=7,n=()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/2**32,r=cv.clouds.cells,i=Float64Array.from(Array.from({length:r**3},()=>r1([n()-.5,n()-.5,n()-.5])).flat()),a=e=>e*e*e*(e*(e*6-15)+10),o=new Float32Array(e**3);for(let t=0,n=0;t<e;t++)for(let s=0;s<e;s++)for(let c=0;c<e;c++,n++){let[l,u,d]=[(c+.5)*r/e,(s+.5)*r/e,(t+.5)*r/e],[f,p,m]=[Math.floor(l),Math.floor(u),Math.floor(d)],h=0;for(let e=0;e<8;e++){let[t,n,o]=[e&1,e>>1&1,e>>2],s=(((m+o)%r*r+(p+n)%r)*r+(f+t)%r)*3,[c,g,_]=[l-f-t,u-p-n,d-m-o];h+=a(1-Math.abs(c))*a(1-Math.abs(g))*a(1-Math.abs(_))*(i[s]*c+i[s+1]*g+i[s+2]*_)}o[n]=.5+.72*h}let s=cv.cells.cells,c=Float64Array.from({length:s**3*3},()=>.1+.8*n()),l=new Float32Array(e**3);for(let t=0,n=0;t<e;t++)for(let r=0;r<e;r++)for(let i=0;i<e;i++,n++){let[a,o,u]=[(i+.5)*s/e,(r+.5)*s/e,(t+.5)*s/e],[d,f,p]=[Math.floor(a),Math.floor(o),Math.floor(u)],m=9,h=9;for(let e=p-1;e<p+2;e++)for(let t=f-1;t<f+2;t++)for(let n=d-1;n<d+2;n++){let r=(((e+s)%s*s+(t+s)%s)*s+(n+s)%s)*3,i=n+c[r]-a,l=t+c[r+1]-o,d=e+c[r+2]-u,f=i*i+l*l+d*d;f<m?(h=m,m=f):f<h&&(h=f)}l[n]=vg(0,.42,Math.sqrt(h)-Math.sqrt(m))}return uv={clouds:lv(o,cv.clouds),cells:lv(l,cv.cells)}}var fv=.52;function pv({position:e,normal:t,core:n,skinIndex:r},i){let a=E_(i),{segments:o}=e1({...p0,build:i,plan:a}),s=e=>o.find(t=>t.id===e),c=({start:e,end:t,length:n})=>t.map((t,r)=>(t-e[r])/n),l=[],u=(e,t,n,{at:r=t.start,fold:i=1,dense:a=1,blood:o=0,rough:s=0,still:u=.35,near:d=n*1.7})=>{let[f,p]=[c(e),c(t)],m=Math.acos(_g(n1(f,p),-1,1))/Th;l.push({at:r,axis:r1(f.map((e,t)=>e+p[t])),inward:m>4?r1(p.map((e,t)=>e-f[t])):null,angle:m,reach:n,fold:i,dense:a,blood:o,rough:s,still:u,near:d})},[d,f,p,m]=[`spineA`,`spineB`,`neck`,`skull`].map(s);u(d,f,.07,{fold:.8,still:.05,near:.2}),u(f,p,.05,{fold:.9,still:.15,near:.12}),u(p,m,.03,{fold:.7,still:.1,near:.075});let h=Eg.map(e=>{let t=a.limbs?.[e]??e_[e],n=o_(e,a.limbs),r=(t===`leg`?[`femur`,`tibia`,`foot`,`toes`]:[`humerus`,`forearm`,`hand`,`fingers`]).map(e=>s(e+n)),i=t!==e_[e],[c,l,p,m]=r,h=t===`leg`;u(e.startsWith(`hip`)?d:{...f},c,h?.075:.05,{fold:i?1:.55,still:i?.75:.12,blood:i?.55:.15,near:h?.15:.1}),u(c,l,h?.05:.038,{blood:.8,rough:.9,still:.6}),u(l,p,h?.03:.022,{blood:.3,rough:.4,still:.32,dense:1.4,near:h?.06:.045}),u(p,m,.018,{blood:.5,rough:.5,still:.5,dense:1.6,near:.045});let g=d0(o,h?`toes`:`fingers`,n).map(({joints:e,skinRadius:t})=>({all:e,r:t})),_=t1(m),v=e.endsWith(`L`)?-1:1,y=g.map(({all:e,r:t},n)=>({all:e,r:t*(h?n?.82:1:.95),up:_.x.map(e=>-e)}));if(!h){let e=t1(p);y.push({all:f0(o,n),r:.0112,up:r1(e.x.map((t,n)=>-t*.75-e.z[n]*v*.65))})}for(let{all:e,r:t}of y)e.slice(1,-1).forEach((n,r)=>{let i=(e,t)=>({start:e,end:t,length:Math.hypot(...t.map((t,n)=>t-e[n]))});u(i(e[r],n),i(n,e[r+2]),t*.75,{at:n,blood:.75,rough:.7,still:.8,dense:2.6,near:t*1.6})});return{bones:r,leg:h,side:v,nails:y.map(({all:e,r:t,up:n})=>{let[r,i]=e.slice(-2),a=r1(i.map((e,t)=>e-r[t])),o=r1(n.map((e,t)=>e-a[t]*n1(n,a)));return{last:Math.hypot(...i.map((e,t)=>e-r[t])),tip:i,r:t,along:a,over:o,across:i1(a,o)}}),frame:_}}),g=o.map(e=>h.findIndex(({bones:t})=>t.includes(e))),_=t1(m),v=t1(f),y=e.length/3,[b,x,S]=[new Uint8Array(y*4),new Uint8Array(y*4),new Uint8Array(y*4)],[C,w]=[new Float32Array(y*4),new Float32Array(y*3)],T=e=>Math.round(255*_g(e,0,1)),E=Float64Array.from(l.flatMap(({at:e,near:t})=>[...e,(t*1.6)**2])),D=o.map(({bone:e})=>[`hand`,`foot`,`fingers`,`toes`].includes(e)),O=o.map(c);for(let i=0;i<y;i++){let a=[e[i*3],e[i*3+1],e[i*3+2]],s=[t[i*3],t[i*3+1],t[i*3+2]],c=o[r[i*4]],{bone:u}=c,d=h[g[r[i*4]]],f=Math.hypot(a[0]-n[i*3],a[1]-n[i*3+1],a[2]-n[i*3+2]),[p,m,y,k,A,j,M,N]=[0,0,.3,0,0,0,0,0],[P,ee,te]=d?[0,0,0]:s1(_,a).map(e=>e*1e3),F=d?1/0:ah(ee,-P,te),I=null;for(let e=F<3?l.length:0;e<l.length;e++){let t=a[0]-E[e*4],n=a[1]-E[e*4+1],r=a[2]-E[e*4+2],i=t*t+n*n+r*r;if(i>E[e*4+3])continue;let o=l[e],s=Math.sqrt(i),c=[t,n,r],u=n1(c,o.axis),d=c.map((e,t)=>e-o.axis[t]*u),f=o.inward?n1(r1(d),o.inward):0,h=_g(o.angle/75,0,1),g=Math.exp(-((u/o.reach)**2))*(1-vg(o.near,o.near*1.6,s)),_=g*o.fold*(Math.max(0,f)*h*1.1+(f>0?1-f:1)*o.still*(1-.75*h));(!I||_>I.folds)&&(I={folds:_,joint:o,along:u});let v=.25+.75*vg(-.3,.8,-f),b=Math.exp(-((s/(o.reach*1.5))**2))*v;p=Math.max(p,b*o.blood),y=Math.max(y,b*o.rough),m+=g*h*.35*Math.max(0,-f-.55)}if(I&&I.folds>.02){let{joint:e,along:t,folds:n}=I;A=n,C.set([...e.axis.map(t=>t*e.dense),t*e.dense],i*4)}else{let e=O[r[i*4]];C.set([...e,n1(e,a)],i*4);let t=n1(a.map((e,t)=>e-c.start[t]),e)/c.length;j=({forearm:.75,hand:1,foot:.9,tibia:.55,humerus:.35,femur:.25}[u]??0)*vg(.02,.2,t)*(1-vg(.8,.98,t))*(I?1-vg(0,.02,I.folds):1)}if(w.set([-9,0,0],i*3),d){let e=_g(-d.side*s[2],0,1);if(m+=.6*vg(.25,.9,e),M=.35*(1-e),D[r[i*4]]){let e=vg(.2,.8,n1(s,d.frame.x));y=Math.max(y,.45,e),m+=.4*e,j*=1-e,k=1-vg(.011,.021,f),p=Math.max(p,.3+.35*k);let t=1/0;for(let{last:e,tip:n,r,along:o,over:s,across:c}of d.nails){let l=[a[0]-n[0],a[1]-n[1],a[2]-n[2]],u=_g(n1(l,o),-e,0),d=Math.hypot(l[0]-o[0]*u,l[1]-o[1]*u,l[2]-o[2]*u);d>=t||(t=d,w.set([n1(l,o)/r,n1(l,c)/r,n1(l,s)/r],i*3))}}}else{let[e,,t]=s1(v,a);m+=.35*vg(-.2,.9,n1(s,v.x)),M=.5*vg(.1,.9,-n1(s,v.x)),y=.2,!u.startsWith(`tail`)&&u!==`skull`&&e<0&&(p=Math.max(p,.25*Math.exp(-((t/.018)**2)))),k=u===`tailC`?.5*(1-vg(.012,.03,f)):0;let n=Math.max(1-vg(3,24,F),.7*(1-vg(20,120,F)));if(n>0){let e=fh(ee,-P,te);y=gg(y,.08,n),M=gg(M,.55,n),m*=1-n,p=gg(p,e.blood,n),k=Math.max(k,e.thin),N=e.oil,A*=1-.8*n,S.set([T(n),T(e.cold*n),T(e.lip),T(Math.max(e.brow,e.hair*fv*n))],i*4),N*=1-e.hair}}b.set([T(p),T(m),T(y),T(k)],i*4),x.set([T(A),T(j),T(M),T(N)],i*4)}return{marks:b,depth:x,looks:S,line:C,nail:w}}function mv(e,t,n=e=>e){let r=m0(e),i=n(E0(r,t)),[a,o]=[sv(i,r),pv(i,e)],{frame:s}=r[1];for(let e=0;e<a.length;e++){let t=o.looks[e*4]/255;if(!t)continue;let[n,r,c]=s1(s,i.position.subarray(e*3,e*3+3)),l=i.normal.subarray(e*3,e*3+3);a[e]*=gg(1,Ch(r*1e3,-n*1e3,c*1e3,[n1(l,s.y),-n1(l,s.x),n1(l,s.z)]),t)}return{...i,open:a,...o}}function hv({build:e,light:t=!1,cell:n=t?.0095:.0075}={}){let r=t?1.4:1,i={skull:e0(.0026*r),hair:yh(t?.6:1),pelvis:T1(t0,.0045*r),blades:T1(r0,.004*r),breastbone:T1(i0,.004*r),limbs:Object.fromEntries(Object.entries(o0).map(([e,t])=>[e,T1(t,(e===`hand`?.0028:.004)*r)]))};if(!t)return{stance:ev(e),flesh:mv(e,n),pores:dv(),...i};let{segments:a}=e1({...p0,build:e}),o=(e,t,n)=>np(e,tp({...e,keep:t,error:n}));return{stance:ev(e),flesh:mv(e,n,e=>o(e,.34,.004)),pores:dv(),ready:Object.fromEntries(a.map(e=>{let{index:t,attributes:{position:n,normal:r}}=ny(e,i,a);return[e.id,o({position:n.array,normal:r.array,index:t.array},.12,.006)]}))}}var gv=`human-meshes`;function _v(e={}){return new Promise((t,n)=>{let r=new Worker(new URL(new URL(`human-BhzSOWOS.js`,import.meta.url).href,``+import.meta.url),{type:`module`,name:gv});r.onmessage=({data:e})=>{r.terminate(),t(e)},r.onerror=e=>{r.terminate(),n(Error(e.message||`The human could not be built`))},r.postMessage(e)})}function vv({position:e,normal:t,index:n}){let r=new vt;return r.setAttribute(`position`,new ct(e.slice(),3)),r.setAttribute(`normal`,new ct(t.slice(),3)),r.setIndex(new ct(n.slice(),1)),r}function yv(e){for(let t of e)t.deleteAttribute(`uv`);return vf(e)}var bv=e=>e.rotateZ(Math.PI/2),xv=new H(0,1,0);function Sv(e,t,n,r=n,{knobs:i=!1,flat:a=1,sides:o=9}={}){let s=new H(...e),c=new H(...t).sub(s),l=c.length(),u=new dt((i?[[0,0],[.8,.02],[1,.09],[.86,.18],[.6,.34],[.56,.55],[.68,.76],[.96,.88],[.86,.97],[0,1]]:[[0,0],[.7,.03],[1,.12],[1,.88],[.7,.97],[0,1]]).map(([e,t])=>new nn(e*gg(n,r,t),t*l)),o);return u.scale(1,1,a),u.applyQuaternion(new ce().setFromUnitVectors(xv,c.normalize())),u.translate(...e)}function Cv(e,t,{r0:n,r1:r=n,spine:i,lean:a=0,wide:o=2,below:s=0,first:c=0}){let l=[],u=e/t;for(let d=c;d<t;d++){let c=(d+.5)/t,f=c*e,p=gg(n,r,c),m=p/n;l.push(Sv([f-u*.45,0,0],[f+u*.45,0,0],p,p,{knobs:!0,sides:14})),l.push(Sv([f,p*.6,0],[f-a*m,p+i*m,0],p*.36,p*.3,{sides:7}));for(let e of[-1,1])l.push(Sv([f,p*.55,0],[f-a*.2,p*.75,e*p*o],p*.3,p*.22,{sides:7}));s&&l.push(Sv([f-u*.4,-p*.6,0],[f-u*.4-a*m,-p-s*m,0],p*.3,p*.2,{sides:7}))}return l}var wv=[[.056,.094,.24],[.083,.112,.215],[.102,.124,.196],[.115,.133,.176],[.123,.141,.157],[.128,.149,.138],[.131,.151,.12],[.132,.144,.096],[.129,.132,.07],[.122,.112,.044],[.11,.07,.012],[.085,.028,-.004]];function Tv(){let e=[];return wv.forEach(([t,n,r],i)=>{let a=rg.spineB*(1-(i+.5)/12),o=i>9;for(let s of[-1,1]){let c=[[a,.004,s*.012],[a-.008,.021,s*t*.36],[gg(a,r,.25),.006,s*t*.8],[gg(a,r,.55),-n*.42,s*t],...o?[[r,-n,s*t*.92]]:[[gg(a,r,.9),-n*.84,s*t*.72],i<7?[r,-n,s*.017]:[r+.03,-n-.005,s*t*.36]]],l=new _t(new ut(c.map(e=>new H(...e))),26,.0052,7);e.push(l)}}),e}function Ev(){let e=[];for(let[t,n,r]of[[-.0462,.1205,1],[-.0572,.1165,.92]])for(let i=0;i<14;i++){let a=(i-6.5)/6.5*1.35,o=Math.abs(a)>.75,s=new pe(1,9,7);s.scale((o?.0046:.0032)*r,(o?.0052:.0066)*r,.0037*r),s.rotateY(-a),e.push(s.translate(n+.046*Math.cos(a)*r,t,.029*Math.sin(a)*r))}return e}function ey({position:e,normal:t,index:n}){let r=e=>e.map((e,t)=>t%3==2?-e:e),i=n.slice();for(let e=0;e<i.length;e+=3)[i[e+1],i[e+2]]=[i[e+2],i[e+1]];return{position:r(e),normal:r(t),index:i}}var ty={tailA:{count:7,r0:.021,r1:.016,spine:.05,lean:.022,wide:2.6,below:.04},tailB:{count:9,r0:.0155,r1:.0105,spine:.034,lean:.018,wide:2,below:.028},tailC:{count:9,r0:.01,r1:.005,spine:.014,lean:.01,wide:1.4,below:.01}};function ny(e,t,n){let{id:r,bone:i}=e;if(i===`skull`)return bv(yv([vv(t.skull),...Ev()]));if(i===`neck`)return bv(yv(Cv(a0.neck,7,{r0:.0125,r1:.011,spine:.016,lean:.006,wide:2})));if(i===`spineA`)return bv(yv([vv(t.pelvis),...Cv(a0.spineA,5,{r0:.022,r1:.02,spine:.026,lean:.004,wide:1.9})]));if(i===`spineB`)return bv(yv([vv(t.blades),vv(t.breastbone),...Tv(),...Cv(a0.spineB,12,{r0:.0185,r1:.0135,spine:.028,lean:.018,wide:1.6})]));if(ty[i]){let{count:t,...n}=ty[i];return yv(Cv(e.length,t,{...n,lean:-n.lean})).rotateX(Math.PI).rotateZ(Math.PI/2)}let a=r.slice(i.length),o=t.limbs[i]&&vv(r.endsWith(`L`)?ey(t.limbs[i]):t.limbs[i]);if(![`hand`,`foot`,`fingers`,`toes`].includes(i))return o;let s=[];if(i===`hand`||i===`foot`){for(let{root:e,joints:t,boneRadius:r}of d0(n,i===`hand`?`fingers`:`toes`,a))s.push(Sv(e,t[0],r*1.02,r*1.12,{knobs:!0}));i===`hand`&&f0(n,a).forEach((e,t,n)=>t&&s.push(Sv(n[t-1],e,l0[t-1][3],l0[t][3],{knobs:!0})))}else for(let{joints:e,boneRadius:t}of d0(n,i,a))e.slice(1).forEach((n,r)=>s.push(Sv(e[r],n,t*(1-r*.12),t*(.92-r*.14),{knobs:!0})));let c=ry(n.find(e=>e.id===r)).invert();for(let e of s)e.applyMatrix4(c);return yv(o?[o,...s]:s)}function ry(e){let{origin:t,x:n,y:r,z:i}=t1(e),a=e=>new H(...e);return new _e().makeBasis(a(n),a(r),a(i)).setPosition(a(t))}var iy=.125,ay=[.55,.22,1],oy=[.18,.98,0],sy=[-.75,.66,0],cy=[.5,.86,0],ly={below:.014,above:-.002,wide:.0185,join:.016},uy={nose:{on:`skull`,spike:`spikeNose`,wide:.013,aside:1.24,below:.006,join:.011,seat:e=>[o1(e,[-.0103,.1738,0]),a1(e,[-.86,.5,0])]},brow:{on:`skull`,spike:`spikeBrow`,wide:.0115,join:.016,seat:e=>[o1(e,[-.055,.1725,0]),a1(e,[-.7,.71,0])]},back:{on:`spineB`,spike:`spikeBack`,seat:(e,t)=>{var n;return t===`side`?(n=Math.sign(e.z[1]),[o1(e,[-.003,.06,.131*n]),a1(e,[-.25,-.3,.92*n])]):[o1(e,[-.062,.06,.03]),t===`upright`?sy:a1(e,[-.95,-.3,0])]}},tailTip:{on:`tailC`,spike:`spikeTail`,seat:e=>[o1(e,[.012,e.length-.006,0]),sy]},thumbL:{on:`handL`,spike:`spikeL`,seat:e=>[o1(e,[-.006,.088,-.055*e.side]),oy]},thumbR:{on:`handR`,spike:`spikeR`,seat:e=>[o1(e,[-.006,.088,-.055*e.side]),oy]},heel:{on:`footR`,spike:`spikeHeel`,out:.009,seat:(e,t)=>t===`heap`&&e.x[1]<-.8?[o1(e,[.034,-.03,0]),sy]:[o1(e,[.06,-.016,.004]),t===`heap`?e.y[1]>.5?cy:[-.35,.94,0]:[-.8,.6,0]]}},dy=e=>[...new Set(xg(e).spikes.filter(e=>uy[e]))],fy=(e,{limbs:t})=>t?.[e]?(e===`heel`?`foot`:`hand`)+o_(t[e],t):uy[e].on;function py(e,t,n){let r=t.find(t=>t.id===fy(e,n)),[i,a]=uy[e].seat({...t1(r),length:r.length,side:r.id.endsWith(`L`)?-1:1},n.rolls?`side`:n.stance),o=r1(a);return{at:i.map((t,n)=>t+o[n]*(uy[e].out??0)),axis:o}}var my={fours:[-.42,.2],upright:[.62,.12],heap:[.86,.04]},hy=24*Th,gy=[[0,0],[0,16.6],[3.9,12.9],[6.7,19.2],[9.4,18],[6.7,11.9],[12,11.9]];function _y(e=iy){let t=new nn(8.05,18.6),n=t.clone().negate().normalize(),r=e/t.length(),i=gy.map(([e,i])=>{let a=new nn(e,i).sub(t).multiplyScalar(r);return new nn(-n.y*a.x+n.x*a.y,n.x*a.x+n.y*a.y)}),a=(e,t)=>new m(new C(i),{depth:e,bevelEnabled:!0,bevelThickness:.0015,bevelSize:t,bevelOffset:0,bevelSegments:2}).translate(0,0,-e/2);return{rim:a(.006,.0045),face:a(.0105,5e-4)}}var vy={wide:.325,line:.0185,ridges:[[.272,.445,.5,-152,112],[.272,.445,.5,128,172],[.207,.375,.485,-106,158],[.207,.375,.485,-160,-124],[.142,.3,.465,-158,96],[.142,.3,.465,116,150],[.08,.222,.45,-100,146],[.022,.13,.42,-150,20]]};function yy(e=iy){let t=([t,n,r,i,a],o=32)=>Array.from({length:o+1},(s,c)=>{let l=(i+(a-i)*c/o)*Th;return new nn(t*Math.sin(l),r+n*Math.cos(l)).multiplyScalar(e)}),n=t=>{let n=vy.line*e,r=[[],[]];t.forEach((e,i)=>{let a=t[Math.min(i+1,t.length-1)].clone().sub(t[Math.max(i-1,0)]).setLength(n);r[0].push(new nn(e.x-a.y,e.y+a.x)),r[1].unshift(new nn(e.x+a.y,e.y-a.x))});let i=(e,t)=>Array.from({length:5},(n,r)=>t.clone().rotateAround(e,-Math.PI*(r+1)/6));return new C([...r[0],...i(t.at(-1),r[0].at(-1)),...r[1],...i(t[0],r[1].at(-1))])},r=vy.ridges.map(e=>n(t(e))),i=(e,t,n)=>new m(e,{depth:t,bevelEnabled:!0,bevelThickness:.0015,bevelSize:n,bevelOffset:0,bevelSegments:2}).translate(0,0,-t/2);return{rim:i(new C(t([vy.wide,.5,.5,-180,180],48).slice(0,-1)),.006,.002),face:i(r,.0105,5e-4)}}var by=`
  float grown = smoothstep(0.0, 1.0, clamp(uGrow * 1.6 - aDelay * 0.6, 0.0, 1.0));
  vec3 transformed = mix(aCore, position, grown);
`,xy=e=>e.toFixed(5),Sy=`
  uniform highp sampler3D uClouds;
  uniform highp sampler3D uCells;
  // The blocks lie askew in the body, so that their repeats never line up on the skin.
  const mat3 ASKEW = mat3(0.71131, 0.40727, -0.57287, -0.24440, 0.90748, 0.34169, 0.65902, -0.10303, 0.74503);
  // Both give the slope for every step of one cell, and the value 0..1; fine is how many cells fit in a pixel.
  vec4 clouds(vec3 p, float fine) {
    vec4 s = textureLod(uClouds, p * ${xy(1/cv.clouds.cells)}, log2(fine * ${xy(cv.size/cv.clouds.cells)}));
    return vec4(s.xyz * ${xy(2*cv.clouds.steepest)} - ${xy(cv.clouds.steepest)}, s.w);
  }
  vec4 cells(vec3 p, float fine) {
    vec4 s = textureLod(uCells, p * ${xy(1/cv.cells.cells)}, log2(fine * ${xy(cv.size/cv.cells.cells)}));
    return vec4(s.xyz * ${xy(2*cv.cells.steepest)} - ${xy(cv.cells.steepest)}, s.w);
  }
  // Too small to draw: fades out.
  float drawn(float fine) { return 1.0 - smoothstep(0.3, 0.75, fine); }
`,Cy=`
  varying vec3 vRest;
  varying float vOpen;
  varying vec4 vMarks;
  varying vec4 vDepth;
  varying vec4 vLine;
  varying vec3 vNail;
  varying vec4 vLooks;
  varying vec3 vHead;
`,wy=`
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
`,Ty={fours:.9,upright:1.1,heap:.4,side:.9},Ey=`
  uniform float uOwnReach;
  vec4 nearerLamp(mat4 lamp, vec4 at) {
    float slope = length(vec3(lamp[0][2], lamp[1][2], lamp[2][2])) / length(vec3(lamp[0][3], lamp[1][3], lamp[2][3]));
    float share = min(0.9, uOwnReach / at.w);
    at.z += share / (1.0 - share) * (at.z - slope * at.w); // in the brackets: the depth of the lamp itself
    return at;
  }
`,e2=`#include <shadowmap_pars_fragment>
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
`,t2=4803149,n2={color:0xe9e2d2,light:.12},r2={color:0xff6a00,light:1.1};function i2(e,t,{color:n,light:r}){return e.onBeforeCompile=e=>{Object.assign(e.uniforms,{uXray:t,uXrayColor:{value:new he(n)},uXrayLight:{value:r}}),e.fragmentShader=`uniform float uXray;
uniform vec3 uXrayColor;
uniform float uXrayLight;
${e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        if (uXray > 0.0) {
          // Keep a little of the shading, so that the rim of a pointer still sets off its face.
          vec3 xrayed = uXrayColor * clamp(dot(diffuseColor.rgb, vec3(0.33)) * 7.0, 0.35, 1.0);
          diffuseColor.rgb = mix(diffuseColor.rgb, xrayed, uXray);
          totalEmissiveRadiance = mix(totalEmissiveRadiance, xrayed * uXrayLight, uXray);
        }`)}`},e}function a2(){let e=new pe(Cp.radius/1e3,40,56),{position:t}=e.attributes,n=new H,r=Math.asin((Cp.iris+.5)/Cp.radius);for(let e=0;e<t.count;e++){n.fromBufferAttribute(t,e);let i=Math.acos(_g(n.y/n.length(),-1,1))/r;i<1&&n.setLength((Cp.radius+Cp.cornea*(1-i*i)**1.6)/1e3),t.setXYZ(e,n.x,n.y,n.z)}return e.computeVertexNormals(),e}function o2(e,t,n,r,i){e.onBeforeCompile=e=>{Object.assign(e.uniforms,{uXray:t,uTurn:n,uLids:r,uSide:{value:i}}),e.vertexShader=`varying vec3 vBall;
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
      const float RADIUS = ${xy(Cp.radius)};
      const float IRIS = ${xy(Cp.iris)};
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
        reflectedLight.directSpecular *= mix(smoothstep(0.3, 0.75, lit), 1.0, uXray);`)}`}}function s2({clouds:e,cells:t}=dv()){return Object.fromEntries(Object.entries({clouds:e,cells:t}).map(([e,t])=>{let n=new ie(t,cv.size,cv.size,cv.size);return n.wrapS=n.wrapT=n.wrapR=h,n.magFilter=lt,n.minFilter=bt,n.generateMipmaps=!0,n.needsUpdate=!0,[e,n]}))}var c2=`#include <lights_physical_pars_fragment>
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
`;function l2(e,t,n,r,i,a){let o={value:new _e().set(0,1,0,0,-1,0,0,0,0,0,1,0,0,0,0,1).multiply(i.clone().invert())},c={value:new H().setFromMatrixColumn(i,2)},l=t=>{t.uniforms.uGrow=e,t.uniforms.uOwnReach={value:n},t.vertexShader=`attribute vec3 aCore;
attribute float aDelay;
uniform float uGrow;
${Ey}${t.vertexShader.replace(`#include <begin_vertex>`,by).replace(`#include <project_vertex>`,`#include <project_vertex>
 if (uGrow == 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);`).replace(`#include <shadowmap_vertex>`,`#include <shadowmap_vertex>
          #if defined(USE_SHADOWMAP) && NUM_SPOT_LIGHT_COORDS > 0
            #pragma unroll_loop_start
            for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
              vSpotLightCoord[ i ] = nearerLamp(spotLightMatrix[ i ], vSpotLightCoord[ i ]);
            }
            #pragma unroll_loop_end
          #endif`)}`},d={uPale:{value:new he(0xad957e)},uBlood:{value:new he(9198153)},uSun:{value:new he(0xd9bea6)}},f=(e,t)=>{l(e),Object.assign(e.uniforms,d,{uClouds:{value:r.clouds},uCells:{value:r.cells},uToHead:o,uOut:c,uSkull:a}),e.vertexShader=`uniform mat4 uToHead;
attribute vec4 aLooks;
attribute float aOpen;
attribute vec4 aMarks;
attribute vec4 aDepth;
attribute vec4 aLine;
attribute vec3 aNail;
${Cy}${e.vertexShader.replace(by,`${by}
 vRest = position;
 vOpen = aOpen;
 vMarks = aMarks;
 vDepth = aDepth;
 vLine = aLine;
 vNail = aNail;
 vLooks = aLooks;
 vHead = (uToHead * vec4(position, 1.0)).xyz;`)}`,e.fragmentShader=`uniform vec3 uPale;
uniform vec3 uBlood;
uniform vec3 uSun;
uniform vec3 uOut;
${Cy}${Sy}${e.fragmentShader.replace(`#include <shadowmap_pars_fragment>`,e2).replace(`#include <lights_physical_pars_fragment>`,c2).replace(`#include <color_fragment>`,`#include <color_fragment>
        vec3 slope = vec3(0.0);
        float gloss = 0.82;
        ${t?`if (uXray == 0.0) discard;
 if (uXray < 1.0)`:``} {
          ${wy}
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
        normal = normalize(abs(det) * normal + sign(det) * (rise.x * r1 + rise.y * r2));`)}`},p=new u({color:0xffffff,roughness:.82});p.onBeforeCompile=e=>f(e,!1);let m=new s({depthPacking:de});m.onBeforeCompile=l;let h=new u({color:p.color,roughness:.82,side:2,shadowSide:1,transparent:!0,forceSinglePass:!0});h.onBeforeCompile=e=>{f(e,!0),Object.assign(e.uniforms,{uXray:t,uGlass:{value:new he(t2)}}),e.fragmentShader=`uniform float uXray;
uniform vec3 uGlass;
${e.fragmentShader.replace(`#include <normal_fragment_maps>`,`diffuseColor.rgb = mix(diffuseColor.rgb, uGlass, uXray) * (gl_FrontFacing ? 1.0 : 0.45);
 #include <normal_fragment_maps>`).replace(`#include <opaque_fragment>`,`
        float rim = 1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition)));
        diffuseColor.a *= mix(1.0, (gl_FrontFacing ? 0.12 : 0.04) + 0.62 * rim * rim, uXray);
        outgoingLight = mix(outgoingLight, outgoingLight * 0.5 + vec3(0.2, 0.21, 0.225), uXray);
        #include <opaque_fragment>`)}`};let g=new s({depthPacking:de});return g.onBeforeCompile=e=>{l(e),e.uniforms.uXray=t,e.fragmentShader=`uniform float uXray;
${e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
      if (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) < uXray) discard;`)}`},{skin:p,shadow:m,veil:h,veilShadow:g}}function u2(e,t,n,r){let i=e.value-t,a=(e.speed+n*i)*r,o=Math.exp(-n*r);e.speed=(e.speed-n*a)*o,e.value=t+(i+a)*o}var d2={fours:`Four-footed.`,upright:`Two-footed. We guessed.`,heap:`Found lying down. Assumed natural.`},f2={swapped:`Two-handed. We guessed.`,other:`One foot, one hand. We guessed.`},p2={swapped:`Legs in front, probably to arrive first.`,legsLeft:`Both legs on the left. Probably walked in circles.`,legsRight:`Both legs on the right. Probably walked in circles.`,crosswise:`A leg and an arm at each end, for balance.`},m2={nose:`horn`,brow:`brow horn`,back:`back plate`,tailTip:`tail spike`,thumb:`thumb spike`,heel:`heel spur`};function h2(e){if(e.length===2&&e.includes(`nose`)&&e.includes(`brow`))return`Two horns, purpose uncertain.`;let t=[...new Set(e.map(e=>e.startsWith(`thumb`)?`thumb`:e))],n=Object.keys(m2).filter(e=>t.includes(e)).map(t=>t===`thumb`&&e.includes(`thumbL`)&&e.includes(`thumbR`)?`thumb spikes`:m2[t]),r=`${n.slice(0,-1).join(`, `)} and ${n.at(-1)}, purpose uncertain.`;return r[0].toUpperCase()+r.slice(1)}var g2=({hipL:e,hipR:t,shoulderL:n})=>e===t?`swapped`:e===n?e===`leg`?`legsLeft`:`legsRight`:`crosswise`,_2={nose:`Horn, purpose uncertain.`,brow:`Horn on the brow, purpose uncertain.`,back:`Single plate on the back, probably for display.`,tailTip:`Tail ends in a weapon.`,thumb:`One thumb spike. The other is missing.`,thumbs:`A spike on each thumb, as expected.`,heel:`Spur on the heel, use unknown.`,none:`One loose part, not placed.`};function v2({build:e}={}){let t=dy(e),n=t.filter(e=>e.startsWith(`thumb`)).length,r=t.length===0?`none`:n===2&&t.length===2?`thumbs`:t.length>1?`several`:n?`thumb`:t[0],i=Cg(e),a=i_(e),o=a_(a)?g2(a):null;return{name:`HUMAN`,lines:[o&&i===`upright`?f2[o]??f2.other:d2[i],...o?[p2[o]]:[],...xg(e).tailBroken?[`Tail broken to fit.`]:[],_2[r]??h2(t),`Known from one specimen.`]}}var y2=2.1,b2=2.6,x2=95,S2=[-35,40],C2=30,w2=30*Th,T2=1.3,E2=55*Th;function e4({build:e,meshes:t=hv({build:e}),horns:n=[],touch:r=!1,rehearsal:i=T2}={}){let a=E_(e),o=new oe;o.name=`human`;let s={value:0},c={bone:new u({color:0xcbb693,roughness:.78}),plaster:new u({color:0xe8e6e0,roughness:.95}),rim:new u({color:1971986,roughness:.6}),face:new u({color:0xf4ecda,roughness:.6,emissive:0xf4ecda,emissiveIntensity:.55}),eyeL:new u({roughness:.06}),eyeR:new u({roughness:.06}),hair:new u({color:2891542,roughness:.9,envMapIntensity:.5,side:2,transparent:!0,depthWrite:!1}),tear:new u({color:9067084,roughness:.05,transparent:!0,opacity:.4,depthWrite:!1})};i2(c.bone,s,n2);for(let e of[c.plaster,c.rim,c.face])i2(e,s,r2);for(let e of n)e.traverse(e=>{e.isMesh&&i2(e.material,s,r2)});let l=(e,t,n)=>{let r=new tn(e,t);return r.castShadow=!0,r.receiveShadow=!0,n.add(r),r},d=e1({...p0,build:e,plan:a}),f=d.segments.map(e=>{let n=new oe;n.name=e.id,n.matrixAutoUpdate=!1;let r=t.ready?.[e.id];return l(r?vv(r):ny(e,t,d.segments),e.bone.startsWith(`tail`)?c.plaster:c.bone,n),o.add(n),n}),p=f.map(e=>e.children[0]),m=f[d.segments.findIndex(e=>e.id===`skull`)],h=r?yy():_y(),g=({at:e,axis:t},n,r,i)=>{let a=new oe;a.name=`cursor`,i?a.add(i):(l(h.rim,c.rim,a),l(h.face,c.face,a));let s=new H(...t),u=n.clone().addScaledVector(s,-n.dot(s)).normalize();return a.matrix.makeBasis(new H().crossVectors(s,u),s,u).setPosition(...e),r!==o&&a.matrix.premultiply(ry(d.segments[f.indexOf(r)]).invert()),a.matrix.decompose(a.position,a.quaternion,a.scale),r.add(a),a},_=new H(...ay).normalize(),v=dy(e).map((e,t)=>{let r=f[d.segments.findIndex(t=>t.id===fy(e,a))],i=r===m,o=g(py(e,d.segments,a),i?new H(1,0,0):_,r,n[t]);return{cursor:o,onHead:i,rest:o.quaternion.clone()}});if(!v.length){let[e,t]=my[a.stance],r=new H(_.x,0,_.z).normalize(),i=r.clone().multiplyScalar(Math.cos(hy)).addScaledVector(xv,Math.sin(hy)),s=new H().crossVectors(xv,i).normalize(),u=new H().crossVectors(i,s),d=Math.atan2(8.05,18.6)+Math.atan2(2.6,6.7),f=u.clone().multiplyScalar(Math.cos(d)).addScaledVector(s,-Math.sin(d)),p=g({at:[e,0,t],axis:f.toArray()},i,o,n[0]);p.updateMatrixWorld(!0),p.position.y=.0015-new gt().setFromObject(p,!0).min.y,p.updateMatrixWorld(!0);let m=new gt().setFromObject(p,!0).getCenter(new H),h=l(new ve(.05,.05,.03),c.plaster,o);h.name=`block`,h.position.copy(m).addScaledVector(r,-.043).setY(.0255),h.rotation.y=Math.atan2(r.x,r.z),v.push({cursor:p,onHead:!1})}let y=[0,1].map(()=>({value:new nn})),b=[-1,1].map((e,t)=>{let n=t?c.eyeR:c.eyeL,r={value:new G};o2(n,s,r,y[t],e);let i=l(a2(),n,m);return i.name=`eye`,i.position.set(-Cp.at[1],Cp.at[0],e*Cp.at[2]).divideScalar(1e3),i.castShadow=!1,i.onBeforeRender=()=>r.value.setFromMatrix4(i.matrix),i}),x=bh.map(e=>{let t=new oe;return t.name=e,t.matrixAutoUpdate=!1,m.add(t),t}),C=[];for(let[e,n]of Object.entries(t.hair??yh())){let t=new tn(vv(n),c.hair);(x[bh.indexOf(e)]??m).add(t),C.push(t)}for(let[e,t]of[-1,1].entries()){let n=new tn(vv(Sh(t)),c.tear);x[e*2+1].add(n),C.push(n)}for(let e of C)e.name=`fine`,e.receiveShadow=!0;let w=t.stance===ev(e)?t.flesh:mv(e,.0075),T=new vt;T.setAttribute(`position`,new ct(w.position,3)),T.setAttribute(`normal`,new ct(w.normal,3)),T.setAttribute(`aOpen`,new ct(w.open,1)),T.setAttribute(`aCore`,new ct(w.core,3)),T.setAttribute(`aMarks`,new ct(w.marks,4,!0)),T.setAttribute(`aDepth`,new ct(w.depth,4,!0)),T.setAttribute(`aLooks`,new ct(w.looks,4,!0)),T.setAttribute(`aLine`,new ct(w.line,4)),T.setAttribute(`aNail`,new ct(w.nail,3)),T.setAttribute(`skinIndex`,new ct(w.skinIndex,4)),T.setAttribute(`skinWeight`,new ct(w.skinWeight,4)),T.setIndex(new ct(w.index,1));let E=new Float32Array(w.position.length/3).map((e,t)=>Math.hypot(w.position[t*3],w.position[t*3+1]-a.height,w.position[t*3+2])),D=E.reduce((e,t)=>Math.max(e,t),0);T.setAttribute(`aDelay`,new ct(E.map(e=>e/D),1));let O={value:0},k={value:new G},A=s2(t.pores),{skin:j,shadow:M,veil:N,veilShadow:P}=l2(O,s,Ty[a.rolls?`side`:a.stance],A,ry(d.segments[f.indexOf(m)]),k),ee=new fe(T,j);ee.name=`flesh`,ee.onBeforeRender=()=>k.value.setFromMatrix4(new _e().extractRotation(m.matrixWorld)),ee.customDepthMaterial=M,ee.frustumCulled=!1,ee.castShadow=!0,ee.receiveShadow=!0;let te=[...d.segments,...bh].map(()=>Object.assign(new W,{matrixAutoUpdate:!1}));o.add(ee,...te);let F=new _e,I=d.segments.findIndex(e=>e.id===`spineB`);function L(e,t=0){e.segments.forEach((e,n)=>{f[n].matrix.copy(ry(e)),te[n].matrix.copy(f[n].matrix),n===I&&te[n].matrix.multiply(F.makeScale(a.stance===`heap`?1:1+t,1,1+t)),f[n].matrixWorldNeedsUpdate=te[n].matrixWorldNeedsUpdate=!0})}let[R,ne]=[1,-1].map(e=>[-1,1].map(t=>new _e().makeTranslation(-Cp.at[1]/1e3*e,Cp.at[0]/1e3*e,t*Cp.at[2]/1e3*e)));function z(e,t){x.forEach((n,r)=>{let[i,a]=[r>>1,r%2];n.matrix.makeRotationZ(-(a?t:e)*Th).premultiply(R[i]).multiply(ne[i]),y[i].value.set(e,t);let o=te[f.length+r];o.matrix.multiplyMatrices(m.matrix,n.matrix),n.matrixWorldNeedsUpdate=o.matrixWorldNeedsUpdate=!0})}L(d),z(0,0),o.updateMatrixWorld(!0),ee.bind(new S(te));let B=new fe(T,N);B.name=`glass`,B.onBeforeRender=ee.onBeforeRender,B.customDepthMaterial=P,B.frustumCulled=!1,B.receiveShadow=!0,B.renderOrder=1,B.bind(ee.skeleton,ee.bindMatrix),o.add(B);let re=!1;B.castShadow=!0,B.onAfterRender=()=>{re=!0,de()};let V=Object.fromEntries([`lift`,`yaw`,`pitch`,`tilt`,`swivel`].map(e=>[e,{value:0,speed:0}])),ie=null,ae=0,se=new H,le=new H(-Cp.at[1],Cp.at[0],0).divideScalar(1e3),ue=new H(...d.segments.find(e=>e.id===`skull`).start);function de(){let e=!re&&ae>i;ee.visible=e||O.value>0&&s.value===0,B.visible=e||O.value>0&&s.value>0;for(let e of p)e.castShadow=O.value<1||s.value>0;let t=vg(.85,1,O.value)*(1-s.value);for(let e of C)e.visible=t>0;c.hair.opacity=t,c.tear.opacity=.4*t,N.depthWrite=s.value<.7}function pe(e){O.value=_g(e,0,1),de();let t=vg(.5,.74,O.value);for(let e of b)e.visible=t>0,e.scale.setScalar(Math.max(.01,t))}function me(e){ie=e?(ie??new H).copy(e):null}function he({cursor:e,rest:t},n){let r=[0,1,2].map(n=>new H().setComponent(n,1).applyQuaternion(t).transformDirection(e.parent.matrix));return _g(Math.atan2(n.dot(r[0]),n.dot(r[2])),-E2,E2)}let ge=2;function ye(e){(e>.5||O.value<1)&&(ge=ae+1.6);let t=ae-ge,n=t<0?0:t<.08?vg(0,.08,t):1-vg(.11,.32,t);t>.4&&(ge=ae+2.2+3.4*(.5+.5*Math.sin(ae*12.9898)));let r=_g(Math.asin(_g(be.x,-1,1))/Th*.7,-10,16);if(z(gg(r,43,n),gg(r*.35,-4,n)),O.value===1)for(let e of b)e.scale.setScalar(1-.08*n)}let be=new H(0,1,0),xe=new H,Se=new H,Ce=0;function we(e){xe.set(0,1,0);let t=0;ie&&(xe.copy(ie),m.worldToLocal(xe).sub(le),t=1/Math.max(.2,xe.length()),xe.normalize(),Math.acos(_g(xe.y,-1,1))>w2&&xe.set(xe.x,0,xe.z).setLength(Math.sin(w2)).setY(Math.cos(w2))),be.lerp(xe,1-Math.exp(-9*e)).normalize(),Ce+=(t-Ce)*(1-Math.exp(-9*e));for(let e of b)Se.copy(be),Se.z-=e.position.z*Ce,e.quaternion.setFromUnitVectors(xv,Se.normalize());ye(e)}let Te=new H,Ee=new H,et=new ce;function tt(t){ae+=t,!re&&ae>i&&de();let[n,r]=[0,0];if(Te.copy(_),ie){o.updateWorldMatrix(!0,!1),o.worldToLocal(se.copy(ie)).sub(ue),Te.copy(se).normalize(),o.worldToLocal(Ee.copy(le).applyMatrix4(m.matrixWorld)).sub(ue);let e=Math.atan2(se.z-Ee.z,se.x-Ee.x)/Th;n=Math.sign(e)*_g(Math.abs(e)-C2,0,x2),r=_g(Math.atan2(se.y,Math.hypot(se.x,se.z))/Th,...S2)}u2(V.lift,+!!ie,y2,t);let s=ie?vg(.25,.75,V.lift.value):0;u2(V.yaw,n*s,b2,t),u2(V.pitch,r,b2,t),u2(V.tilt,Math.sign(n)*dg*s,b2*.6,t);let c=vg(.9,1,O.value);L(e1({build:e,plan:a,lift:V.lift.value,yaw:V.yaw.value,pitch:V.pitch.value,tilt:V.tilt.value,sway:c*a.sway*Math.sin(ae*.7)}),c*.014*Math.sin(ae*1.5)),m.updateWorldMatrix(!0,!1),we(t);let l=v.find(e=>e.onHead);if(l){u2(V.swivel,he(l,Te),b2*2,t),et.setFromAxisAngle(xv,V.swivel.value);for(let{cursor:e,onHead:t,rest:n}of v)t&&e.quaternion.copy(n).multiply(et)}}pe(0);let nt=function(){let e=[];for(let t=0;t<w.position.length;t+=75)e.push(new H().fromArray(w.position,t));for(let t of[null,_.clone().multiplyScalar(5)]){me(t),tt(100),o.updateMatrixWorld(!0);for(let t of[m,...v.map(e=>e.cursor)])t.traverse(({geometry:t,matrixWorld:n})=>{for(let r=0;r<(t?.attributes.position.count??0);r+=9)e.push(new H().fromBufferAttribute(t.attributes.position,r).applyMatrix4(n))})}return me(null),tt(100),ae=0,e}(),rt=new gt().setFromPoints(nt);rt.min.y=0;let it=v.map(({cursor:e})=>{let t=new _e().copy(e.matrixWorld).invert(),n=new gt;return e.traverse(e=>{e.isMesh&&(e.geometry.computeBoundingBox(),n.union(e.geometry.boundingBox.clone().applyMatrix4(t.clone().multiply(e.matrixWorld))))}),n.getCenter(new H)});return{group:o,outline:nt,box:rt,viewFrom:new H(...ay),setGrow:pe,lookAt:me,pointers:function(){return v.map(({cursor:e},t)=>(e.updateWorldMatrix(!0,!1),e.localToWorld(it[t].clone())))},update:tt,dispose:function(){o.removeFromParent();for(let e of n)e.removeFromParent();o.traverse(e=>e.geometry?.dispose()),ee.skeleton.dispose();for(let e of[j,M,N,P,...Object.values(c),...Object.values(A)])e.dispose()},get xray(){return s.value},set xray(e){s.value=_g(Number(e),0,1),de()}}}typeof document>`u`&&globalThis.name===gv&&(onmessage=({data:e})=>{let t=hv(e),n=e=>Object.values(e).flatMap(e=>ArrayBuffer.isView(e)?e.buffer:typeof e==`object`?n(e):[]);postMessage(t,n(t))});var t4=[-10,75],n4=[0,60],r4=Math.PI/180,i4=Object.fromEntries(hc.map(e=>[e.id,e])),a4={femur:296,tibia:250,foot:298,toes:0},o4={humerus:262,forearm:276,hand:275,fingers:0},s4={humerus:200,forearm:320,hand:275,fingers:0},c4=35,l4=45,u4=15,d4=(e,t)=>i4[e].length*Math.sin(t*r4),f4=e=>-Object.entries(e).reduce((e,[t,n])=>e+d4(t,n),0),p4=(e,t,n)=>Object.fromEntries(Object.keys(e).map(r=>[r,e[r]+(t[r]-e[r])*n])),m4=(e,[t,n])=>Math.min(n,Math.max(t,e));function h4(e,t,n){let r=Math.sign(e(t));if(r===Math.sign(e(n)))return Math.abs(e(t))<Math.abs(e(n))?t:n;for(let i=0;i<40;i++){let i=(t+n)/2;Math.sign(e(i))===r?t=i:n=i}return(t+n)/2}function g4(e,t,n){let r={},i=n;for(let[n,a]of[[`tailA`,.3],[`tailB`,.7],[`tailC`,1]]){let o=180+e+t*a;i+d4(n,o)<0&&(o=180+Math.asin(Math.min(1,i/i4[n].length))/r4),r[n]=o,i=Math.max(0,i+d4(n,o))}return r}function _4(e,t,n){let r={...a4,femur:a4.femur+n},i={spineA:e,spineB:e-4},[,a]=i4.femur.attach,[o,s]=i4.humerus.attach,c=f4(r)+a*Math.cos(e*r4),l=c+d4(`spineA`,i.spineA)+d4(`spineB`,i.spineB)+o*Math.sin(i.spineB*r4)-s*Math.cos(i.spineB*r4),u=l<=f4(o4),d=u?p4(o4,s4,h4(e=>f4(p4(o4,s4,e))-l,0,1)):{humerus:250+e*.4,forearm:310+e*.4,hand:305,fingers:290};return{handsDown:u,pitch:{...i,...r,...d,...g4(e,t,c),neck:24+e*.7,skull:-14}}}function v4({tilt:e,droop:t,spikeSockets:n=[],limbs:r=null,held:i=0}){let a=m4(e,t4),o=m4(t,n4);if(!dl(r))return cu(r,{tilt:a,droop:o,spikeSockets:n,held:i});let s=e=>bc(_4(a,o,e).pitch,n),c=s(0);return _4(a,o,0).handsDown||al(c).contacts.some(e=>e.startsWith(`tail`))?c:s(h4(e=>{let t=s(e),n=t.segments.find(e=>e.bone===`toes`);return(n.start[0]+n.end[0])/2-al(t).comX},-35,c4))}var y4=[`shoulderL`,`shoulderR`],b4=30;function x4(e){let{stable:t,contacts:n}=al(e),r=ol(e),i=e.spikes.map(e=>e.id),a=i.includes(`spikeNose`),o=i.every(e=>e===`spikeL`||e===`spikeR`),s=e.stance?fu(e):null,c=s?y4.every(t=>e.stance.down.has(t)):n.includes(`fingers`),l=`walks`;r.broken?l=`tailBreaks`:(s??{stable:t}).stable||(l=`topples`);let u=null,d=rl(e).spineA;return r.broken&&(r.hung=d<b4),s?{outcome:l,bend:r,onFours:c,spikes:i,spikeOnNose:a,resembles:u,limbs:e.limbs,down:[...e.stance.down],falls:s.falls}:(i.length===1&&a?c&&d<l4&&(u=`crystalPalace`):o?d>=l4&&r.broken?u=`dollo`:d<=u4&&l===`walks`&&(u=`modern`):u=null,{outcome:l,bend:r,onFours:c,spikes:i,spikeOnNose:a,resembles:u})}var S4=Math.PI/180,C4=Object.fromEntries(hc.map(e=>[e.id,e.length])),w4=2.6,T4=.66,E4=1.1,e3=.99,t3=.9995,n3=240,r3={hindL:0,frontL:.25,hindR:.5,frontR:.75},i3={hind:{upper:`femur`,lower:`tibia`,end:`foot`,bend:1,lift:.22},front:{upper:`humerus`,lower:`forearm`,end:`hand`,bend:-1,lift:.18}},a3=.022,o3={hind:0,front:.25},s3=e=>e*e*(3-2*e),c3=(e,t)=>Math.atan2(t[1]-e[1],t[0]-e[0]);function l3(e,t,n){if(e<T4)return[t*(.5-e/T4),0];let r=(e-T4)/.33999999999999997;return[t*(s3(r)-.5),n*Math.sin(Math.PI*r)]}function u3(e,t,n,r,i,a){let o=Math.hypot(t[0]-e[0],t[1]-e[1]);if(o>(n+r)*a||o<Math.abs(n-r)*1.02)return null;let s=(n*n+o*o-r*r)/(2*n*o),c=c3(e,t)+i*Math.acos(Math.min(1,Math.max(-1,s))),l=[e[0]+n*Math.cos(c),e[1]+n*Math.sin(c)];return[c/S4,c3(l,t)/S4]}function d3({tilt:e,droop:t,spikeSockets:n=[],limbs:r=null}){if(!dl(r))return h3(r,{tilt:e,droop:t,spikeSockets:n});let i=v4({tilt:e,droop:t,spikeSockets:n}),a=rl(i),o=(e,t)=>i.segments.find(t=>t.bone===e)[t],s=o(`fingers`,`start`)[1]<.08,c=s?[`hind`,`front`]:[`hind`],l=(e,t,n,r=t3,i=1)=>{let{upper:a,lower:s,end:c,bend:l,lift:u}=i3[e],[d,f]=l3((t%1+1)%1,n,u).map(e=>e*i),p=o(c,`start`),m=a3*Math.cos((t-o3[e])*4*Math.PI)*i;return u3(o(a,`start`),[p[0]+d,p[1]+f-m],C4[a],C4[s],l,r)},u=E4,d=e=>c.every(t=>{for(let n=0;n<n3;n++)if(!l(t,n/n3,e,e3))return!1;return!0});for(;u>.1&&!d(u);)u-=.05;return u<=.1?null:{poseAt:function(e,t=1){let r=e/w4,i=Math.sin(r*4*Math.PI)*t,o=[`L`,`R`].map(e=>{let n={...a};n.neck+=i*1.6,n.skull-=i*1.2,n.tailB-=(t+i)*.6,n.tailC-=(t+i)*1.2;for(let i of c){let[a,o]=l(i,r+r3[i+e],u,t3,t);n[i3[i].upper]=a,n[i3[i].lower]=o}if(!s){let i=Math.sin((r+r3[`hind${e}`])*2*Math.PI)*7*t;for(let e of[`humerus`,`forearm`,`hand`,`fingers`])n[e]+=i}return n});return bc(o[0],n,{},o[1])},speed:u/(T4*w4),stride:u,onFours:s,limbsOnGround:e=>c.flatMap(t=>[`L`,`R`].filter(n=>((e/w4+r3[t+n])%1+1)%1<T4).map(e=>i3[t].end+e))}}var f3={leg:{...i3.hind,bones:[`femur`,`tibia`,`foot`,`toes`]},arm:{...i3.front,bones:[`humerus`,`forearm`,`hand`,`fingers`]}},p3={hipL:r3.hindL,hipR:r3.hindR,shoulderL:r3.frontL,shoulderR:r3.frontR},m3=.03;function h3(e,{tilt:t,droop:n,spikeSockets:r}){let{stance:i}=v4({tilt:t,droop:n,spikeSockets:r,limbs:e}),a=ll.filter(e=>i.down.has(e)),o=e.hipL===e.hipR?0:m3*(e.hipL===`arm`?1:-1),s=e=>Math.cos(i.lean[e.startsWith(`hip`)?`hip`:`shoulder`]*S4),c=(t,n,{stride:r,heavy:a=1,limit:c=t3,amount:l=1,drop:u=0})=>{let{upper:d,lower:f,bend:p,lift:m}=f3[e[t]],h=i.reach[t],[g,_]=l3(((n+p3[t])%1+1)%1,r,m).map((e,t)=>e*l*(t?1-u:1)),v=a*(a3*Math.cos(n*4*Math.PI)+o*Math.sin((n+p3.hipL+T4/2)*2*Math.PI))*l,y=[0,1].map(e=>{let t=e?Math.sin:Math.cos;return C4[d]*t(h[d]*S4)+C4[f]*t(h[f]*S4)});return u3([0,0],[y[0]+g,y[1]+(_-v)/s(t)],C4[d],C4[f],p,c)},l=[[1,e3],[.5,.995],[0,.999]].map(([e,t])=>{let n=n=>a.every(r=>{for(let i=0;i<n3;i++)if(!c(r,i/n3,{stride:n,heavy:e,limit:t}))return!1;return!0}),r=E4;for(;r>.1&&!n(r);)r-=.05;return{stride:r,heavy:e}}).find(({stride:e})=>e>.1);if(!l)return null;let{stride:u,heavy:d}=l,f=u/(T4*w4),p=e=>a.filter(t=>((e/w4+p3[t])%1+1)%1<T4);return{poseAt:function(t,n=1,o=0){let s=t/w4,l=Math.sin(s*4*Math.PI)*n,f={...i.trunk};f.neck+=l*1.6,f.skull-=l*1.2,f.tailB-=(n+l)*.6,f.tailC-=(n+l)*1.2;let p={};for(let t of ll){let{upper:r,lower:l,bones:f}=f3[e[t]],m={...i.reach[t]};if(a.includes(t))[m[r],m[l]]=c(t,s,{stride:u,heavy:d,amount:n,drop:o});else{let e=Math.sin((s+p3[t.endsWith(`L`)?`hipL`:`hipR`])*2*Math.PI)*7*n;for(let t of f)m[t]+=e}p[t]=m}return tu({...i,trunk:f,reach:p},r)},speed:f,stride:u,onFours:a.length===4,feet:a.map(t=>f3[e[t]].bones.map(e=>Sc.id(e,t))),limbsOnGround:t=>p(t).map(t=>f3[e[t]].end+t)}}var{PI:g3,abs:_3,acos:v3,atan2:y3,cos:b3,exp:x3,hypot:S3,max:Y,min:C3,sign:w3,sin:T3}=Math,X=g3/180,E3=[0,1,0],e6=(e,t,n)=>C3(n,Y(t,e)),t6=(e,t,n)=>e+(t-e)*n,n6=e=>e<=0?0:e>=1?1:e*e*(3-2*e),Z=(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],r6=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],i6=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],a6=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],o6=e=>S3(e[0],e[1],e[2]),s6=e=>{let t=o6(e)||1;return[e[0]/t,e[1]/t,e[2]/t]},c6=(e,t)=>v3(e6(i6(s6(e),s6(t)),-1,1)),l6=e=>e?e.isVector3?[e.x,e.y,e.z]:[e[0],e[1],e[2]]:null;function u6(e){let t=e|0,n=()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296};return n.keep=()=>{let e=t;return()=>{t=e}},n}var d6=(e,t)=>[b3(t)*b3(e),T3(t),b3(t)*T3(e)];function f6(e,t,n){let r=[-T3(e),0,b3(e)],i=[-T3(t)*b3(e),b3(t),-T3(t)*T3(e)],[a,o]=[b3(n),T3(n)];return{along:d6(e,t),dorsal:[i[0]*a-r[0]*o,i[1]*a-r[1]*o,i[2]*a-r[2]*o],lateral:[r[0]*a+i[0]*o,r[1]*a+i[1]*o,r[2]*a+i[2]*o]}}var p6={along:.97,up:-.112},m6={along:.325,up:.068},h6=[`nose`,`brow`],g6=h6.map(e=>el[e]),_6=.45,v6=[[`neck`,.45,.42],[`neck`,.8,.32],[`skull`,0,.29],[`skull`,.5,.25],[`skull`,1,.2]],y6=[[`neck`,.75,.2],[`skull`,0,.21],[`skull`,.3,.22],[`skull`,.7,.19],[`skull`,1.06,.1],[`skull`,1,-.2]];function b6(e,t=[]){let n=(e.outline??y6).map(([t,n,r])=>{let{start:i,end:a,lateral:o=[0,0,1]}=e.segments.find(e=>e.id===t),s=r6(a,i);return Z(Z(i,s,n),s6(a6(o,s)),r)});for(let{id:r,at:i,direction:a}of e.spikes)t.includes(r)&&n.push(Z(i,a,_c.length));return n}function x6(e){let[t,n,r]=[`neck`,`skull`,`spineB`].map(t=>e.segments.find(e=>e.id===t)),i=e=>y3(e.end[1]-e.start[1],e.end[0]-e.start[0]),a={nape:t.start,back:r.start,neckLength:t.length,skullLength:n.length,chest:i(r),angles:[0,i(t),0,i(n),0]},o=S6(a,a.angles);return a.floor=v6.map(([e,t,n])=>C3(n,C6(o,a,e,t)[1])),a}function S6(e,t){let n=f6(t[0],t[1],t[4]*_6),r=f6(t[2],t[3],t[4]),i=Z(e.nape,n.along,e.neckLength),a=({along:t,up:n})=>Z(Z(i,r.along,t*e.skullLength),r.dorsal,n);return{neck:n,skull:r,occiput:i,snout:Z(i,r.along,e.skullLength),grip:a(p6),eyes:a(m6)}}var C6=(e,t,n,r)=>n===`neck`?Z(t.nape,e.neck.along,t.neckLength*r):Z(e.occiput,e.skull.along,t.skullLength*r),w6={neckYaw:55,neckDown:58,neckUp:78,neckRange:[-52,98],yaw:60,bend:[-108,34],pitch:[-68,52],roll:24},T6={neckYaw:30,neckDown:0,neckUp:19,neckRange:[-90,90],yaw:36,bend:[-26,22],pitch:[-24,26],roll:14};function E6(e,t,n,r){let[,i,,a]=e.angles,o=t===T6?i:e.chest;return{neckYaw:[-t.neckYaw*X,t.neckYaw*X],neckPitch:[C3(i,Y(o-t.neckDown*X,t.neckRange[0]*X)),Y(i,C3(o+t.neckUp*X,t.neckRange[1]*X))],skullYaw:[n-t.yaw*X,n+t.yaw*X],skullPitch:[Y(C3(t.pitch[0]*X,a),C3(r+t.bend[0]*X,r+a-i)),C3(Y(t.pitch[1]*X,a),Y(r+t.bend[1]*X,r+a-i))]}}function eb(e,t,n){let{neckYaw:r,neckPitch:i}=E6(e,t,0,0),[a,o]=[e6(n[0],...r),e6(n[1],...i)],{skullYaw:s,skullPitch:c}=E6(e,t,a,o);return[a,o,e6(n[2],...s),e6(n[3],...c),e6(n[4],-t.roll*X,t.roll*X)]}var tb=(e,t)=>v6.map(([n,r],i)=>Y(0,e.floor[i]-C6(t,e,n,r)[1]));function nb(e,t,n){let r=eb(e,t,n);for(let n=0;n<160;n++){let n=tb(e,S6(e,r));if(Y(...n)<1e-4)return r;let i=eb(e,t,Y(n[0],n[1],n[2])>1e-4?[r[0],r[1]+.012,r[2],r[3],r[4]]:[r[0],r[1],r[2],r[3]+.015,r[4]]);i[1]===r[1]&&i[3]===r[3]&&(i[1]+=.012),r=i[1]===r[1]&&i[3]===r[3]?r.map((t,n)=>t6(t,e.angles[n],.1)):i}return e.angles.slice()}function rb(e,t){let n=t.length,r=e.map((e,n)=>[...e,t[n]]);for(let e=0;e<n;e++){let t=e;for(let i=e+1;i<n;i++)_3(r[i][e])>_3(r[t][e])&&(t=i);[r[e],r[t]]=[r[t],r[e]];for(let t=0;t<n;t++){if(t===e)continue;let i=r[t][e]/r[e][e];for(let a=e;a<=n;a++)r[t][a]-=i*r[e][a]}}return r.map((e,t)=>e[n]/e[t])}function ib(e,t,n,r,i=26){let a=r[4],o=e=>[e[0],e[1],e[0]+e[2],e[1]+e[3],a],s=r6(n,e.nape),c=Z(e.nape,s,C3(1,(e.neckLength+e.skullLength+.1)/(o6(s)||1))),l=!1,u=eb(e,t,r),d=[u[0],u[1],u[2]-u[0],u[3]-u[1]],f=d.slice();for(let r=0;r<i;r++){r>=i*.6&&(l=!0),l&&(c=n);let a=o(d),s=S6(e,a),u=r6(s.grip,c),p=r6(s.grip,s.occiput),m=a6([-T3(a[2]),0,b3(a[2])],p),h=[a6(E3,r6(s.grip,e.nape)).map(e=>-e),Z(a6([-T3(a[0]),0,b3(a[0])],r6(s.occiput,e.nape)),m),a6(E3,p).map(e=>-e),m];v6.forEach(([t,n],r)=>{let i=e.floor[r]-C6(s,e,t,n)[1];if(i<=0)return;let o=b3(a[1])*e.neckLength*(t===`neck`?n:1),c=t===`neck`?0:b3(a[3])*e.skullLength*n;u.push(i*2),[0,-2*(o+c),0,-2*c].forEach((e,t)=>h[t].push(e))});let g=l?0:.02*.75**r,_=g+2e-4+2.4*Y(0,o6(u)-.25),v=[0,0,0,0],y=[0,1,2,3];for(let n=0;n<4&&y.length;n++){let n=u.map((e,t)=>e+v.reduce((e,n,r)=>e+(y.includes(r)?0:n*h[r][t]),0)),r=rb(y.map(e=>y.map(t=>h[e].reduce((e,n,r)=>e+n*h[t][r],0)+(e===t?_:0))),y.map(e=>-h[e].reduce((e,t,r)=>e+t*n[r],0)-g*(d[e]-f[e])));y.forEach((e,t)=>{v[e]=e6(r[t],-.4,.4)});let i=d.map((e,t)=>e+v[t]),a=E6(e,t,i[0],i[1]),o=[a.neckYaw,a.neckPitch,a.skullYaw.map(e=>e-i[0]),a.skullPitch.map(e=>e-i[1])],s=y.filter(e=>i[e]<o[e][0]-1e-9||i[e]>o[e][1]+1e-9);if(!s.length)break;for(let e of s)v[e]=e6(i[e],...o[e])-d[e];y=y.filter(e=>!s.includes(e))}d=d.map((e,t)=>e+v[t]);let b=Y(...v.map(_3));if(l&&b<1e-7)break;b<.002&&(l=!0)}let p=nb(e,t,o(d)),{grip:m}=S6(e,p);return{q:p,grip:m,gap:o6(r6(m,n))}}function ab(e,t,n,{neckShare:r=.34,alert:i=5*X,side:a=0}={}){let o=e.angles.slice();for(let s=0;s<4;s++){let[s,c,l]=r6(n,S6(e,o).eyes),u=y3(l,s);a||=w3(u),_3(u)>2.6&&a&&w3(u)!==a&&(u=a*g3);let d=y3(c,S3(s,l))-5*X,f=d-e.angles[3];o=eb(e,t,[Y(r*_3(u),_3(u)-t.yaw*X)*w3(u),e.angles[1]+i+.4*e6(f,-.9,.9),u,d,0])}return o}var ob=[[3.3,.74],[3.1,.78],[6.2,.6],[5.6,.62],[5.2,.56]],sb=[[3.7,.84],[3.7,.84],[4.6,.78],[4.6,.78],[5,.6]],cb=[[9,.9],[9,.9],[10,.85],[10,.85],[9,.8]],lb=[[4.6,.74],[4.6,.72],[5.6,.68],[5.6,.64],[5,.6]],ub=[[7,.95],[7,.95],[8,.92],[8,.92],[7,.9]],db=(e,t,n)=>e.map(([e,r])=>[e*t,Y(r,n)]),fb={lean:1.15,hesitate:1.9,coil:.24,strike:.23,lift:.95,show:1.55},pb={lean:1.6,hesitate:2.1,coil:.3,strike:.36,lift:.95,show:1.7},mb={lean:1.7,hesitate:1.3,coil:0,strike:1.5,lift:1.3,show:1.7},hb={lean:1,hesitate:1.3,coil:.22,strike:.23,lift:.8,show:1},gb={lean:1.3,hesitate:1.4,coil:.28,strike:.34,lift:.85,show:1.1},_b={lean:1.2,hesitate:.7,coil:0,strike:1.1,lift:.9,show:1},vb=[`lean`,`hesitate`,`coil`,`strike`,`lift`,`show`],yb={stand:.42,fallen:.3,calm:.3},bb=.24,xb=.07,Sb={after:.3,before:.6,turn:14},Cb={shut:.07,gape:.05,tug:.14,again:[.42,.56,.7]},wb=2.5,Tb=7,Eb=12,e8=7,t8=42,n8=1/120,r8=.6;function i8({pose:e,getPose:t=()=>e,outcome:n=`walks`,origin:r=[0,0,0],seed:i=1882,reducedMotion:a=!1,gentle:o=!1,brisk:s=!1}={}){let c=u6(i),l=n!==`walks`,u=l?T6:w6,d=a||o,[f,p,m]=s?[hb,gb,_b]:[fb,pb,mb],h=d?m:l?p:f,g=e=>d?db(e,.48,1):l?db(e,.62,.82):e,_=d?yb.calm:l?yb.fallen:yb.stand,v=t(),y=x6(v),b=0,x=[0,0,0,0,0],S=[0,0,0,0,0],C=null,w=null,T=null,E=0,D={notice:.24,eyes:0,head:.6},O=0,k={goal:0,until:0,next:1.5},A={start:-9,next:1.2,slow:1},j=null,M=null,N=()=>l6(r),P=()=>x.map((e,t)=>e+y.angles[t]);function ee(e){return ab(y,u,e,{side:E,alert:(l?9:5)*X})}function te(e=1){b-A.start<.4||Object.assign(A,{start:b,slow:e,next:b+2.1+3.6*c()})}function F(e,t){if(!t){Object.assign(D,{notice:.24,eyes:0,head:.6}),[C,w,T,O]=[null,null,null,0];return}let{eyes:n,skull:r}=S6(y,P());if(!w){if(D.notice-=e,D.notice>0)return;C=Z(n,r.along,o6(r6(t,n))),w=t,te()}D.eyes-=e,c6(r6(t,n),r6(w,n))>2.2*X&&D.eyes<=0?(w=t,D.eyes=.13+.14*c()):w=Z(w,r6(t,w),1-x3(-e/.3)),C=Z(C,r6(w,C),1-x3(-e/.028));let i=T?c6(r6(w,n),r6(T,n)):g3;if(i>5*X){if((O+=e)>D.head){i>22*X&&i<g3&&c()<.6&&te(),T=w,O=0,D.head=(l?.35:.15)+.22*c();let e=y3(T[2]-n[2],T[0]-n[0]);(_3(e)<2.4||!E)&&(E=w3(e)||1)}}else O=0,T&&=Z(T,r6(w,T),1-x3(-e/.8))}function I(e){if(T&&!a){if(k.next!==null&&b>k.next){let t=c()<.65&&k.goal===0?-(w3(e)||1):w3(e)||1;Object.assign(k,{goal:t*(11+7*c())*X,until:b+1+.9*c(),next:null})}else k.next===null&&b>k.until&&Object.assign(k,{goal:0,next:b+2.6+3.5*c()})}else T||Object.assign(k,{goal:0,next:b+1.3});return k.goal-.1*e}function L(e,t,n){for(let r=0;r<5;r++){let[i,a]=t[r];S[r]+=(i*i*(e[r]-y.angles[r]-x[r])-2*a*i*S[r])*n,x[r]+=S[r]*n}}let R=e=>e.forEach((e,t)=>{x[t]=e-y.angles[t]});function ne(e){Object.assign(j,{phase:e,since:0,from:P()}),e===`hesitate`&&te()}function z(e,t,n){let{q:r}=ib(y,u,e,n,18);return s6(Z(s6(r6(t,e)),S6(y,r).skull.along,-3))}function B(e,t=t8){let n=ab(y,u,e,{neckShare:.5,side:E,alert:(l?14:11)*X}),r=r6(e,S6(y,n).eyes),i=y3(r[2],r[0])+t*X,o=y3(r[1],S3(r[0],r[2]))-(t?Tb:Eb)*X,s=t?6:-(w3(i)||1)*(a?2:5);return eb(y,u,[i*.42,n[1],i,o,s*X])}let re=()=>j.phase===`hesitate`&&j.eye&&j.since>Sb.after&&j.since<h.hesitate-Sb.before;function V(e,t,n){let r=j;r.since+=e,!r.locked&&t&&(r.target=t);let i=h[r.phase]?C3(1,r.since/h[r.phase]):1;(n||r.phase!==r.solved)&&(Object.assign(r,{solved:r.phase,natural:ee(r.target),goal:null}),[`lean`,`hesitate`,`coil`].includes(r.phase)&&(r.away=z(r.target,r.home,r.natural)));let o=e=>Z(r.target,r.away,C3(e,o6(r6(r.home,r.target)))),{natural:s}=r,c=(e,t,n=14)=>(r.goal??=ib(y,u,e,[...s.slice(0,4),t],n)).q.slice(),l=-(w3(s[2])||1),f=!1;if(r.phase===`lean`)L(c(o(_),l*(a?0:9)*X),g(sb),e),i===1&&ne(`hesitate`);else if(r.phase===`hesitate`){let t=h.hesitate-r.since,n=a?0:T3(t*2*g3*2.7)*n6((.75-t)*6)*n6(t*5),s=c(o(_-.035*n),-l*(a?0:7)*X);s[3]+=1.6*X*n,re()&&(r.toEye??=ee(r.eye),s[2]+=e6(r.toEye[2]-s[2],-Sb.turn*X,Sb.turn*X),s[3]+=e6(r.toEye[3]-s[3],-Sb.turn*X,Sb.turn*X)*.6),L(s,g(sb),e),i===1&&(!r.wait?.()||r.since>h.hesitate+r.patience)&&ne(`coil`)}else if(r.phase===`coil`)L(c(o(_+(d?0:bb*n6(i))),0),g(cb),e),i===1&&(r.locked=!0,ne(`strike`));else if(r.phase===`strike`){c(r.target,r.from[4]*.3,40);let{goal:e}=r,t=d?n6(i):i**2.3;if(R(e.q.map((e,n)=>t6(r.from[n],e,t))),i===1){R(e.q);let t=d?0:2.3/h.strike*.1;e.q.forEach((e,n)=>{S[n]=(e-r.from[n])*t}),r.contact=f=!0,r.at=e.grip,r.gap=e.gap,te(.7),ne(`lift`)}else S.fill(0)}else r.phase===`lift`&&r.since<Cb.tug&&!d&&(r.goal??={q:eb(y,u,[r.from[0]*.97,r.from[1]+1.5*X,r.from[2]*.95,r.from[3]+7*X,r.from[4]-l*5*X])}),r.goal??={q:B(r.eye??r.target)},r.phase===`show`&&!a&&n&&(r.goal.q=eb(y,u,r.goal.q.map((e,t)=>t===4?e+e8*X*n6((r.since-.25)/.3):e))),L(r.goal.q,r.phase===`lift`?g(lb):d?db(ub,.7,1):ub,e),r.phase===`lift`&&i===1?ne(`show`):r.phase===`show`&&(!r.blinked&&r.since>.75&&(r.blinked=!0,te(1.7)),i===1&&(r.done=!0));return f}function ie(e,t,n){if(b+=e,j){let r=j;if(F(e,r.contact||re()?r.eye??r.target:r.target),V(e,t,n))return!0}else if(M){F(e,t);let n=M.q.slice(),r=a?.4:1;if(n[1]+=1.1*X*r*T3(b*1.45),n[3]+=.8*X*r*T3(b*1.45-.7),n[2]+=.8*X*r*T3(b*.43),n[4]+=.5*I(0),M.greets&&T){let e=ee(T);[[0,5],[2,16],[3,8]].forEach(([t,r])=>{n[t]+=e6(e[t]-M.q[t],-r*X,r*X)})}L(n,db(ob,.6,.85),e)}else{F(e,t);let n=T?ee(T):y.angles.slice();if(n[4]+=I(n[2]),T){let e=a?.4:1;n[1]+=.5*X*e*T3(b*1.7),n[3]+=.8*X*e*T3(b*.9+1)*T3(b*.37),n[2]+=1.1*X*e*T3(b*.61)*T3(b*.23+2)}L(n,g(ob),e)}return nb(y,u,P()).forEach((e,t)=>{let n=e-y.angles[t];_3(n-x[t])>1e-9&&(S[t]=0),x[t]=n}),!1}function ae(){if(!j)return 0;let{phase:e,since:t}=j,n=h[e]?C3(1,t/h[e]):1;if(e===`coil`)return .16*n6(n);if(e===`strike`)return t6(.16,1,n6(n/.55));if(e===`lift`){let[e,n,r]=Cb.again,i=d?0:.42*n6((t-e)/(n-e))*n6((r-t)/(r-n)),a=xb*n6(t/.45);return t6(1,Y(Cb.gape,a),n6(t/(d?.3:Cb.shut)))+i}return e===`show`?xb:0}function oe(e){let t=e===v?y:x6(e);return se(e,S6(t,nb(t,u,x.map((e,n)=>e+t.angles[n]))))}function se(e,t){let n=e.segments.map(e=>e.id===`neck`?{...e,end:t.occiput,lateral:t.neck.lateral}:e.id===`skull`?{...e,start:t.occiput,end:t.snout,lateral:t.skull.lateral}:e),r=e.spikes.map(n=>g6.includes(n.id)?a8(n,e,t):n);return{...e,segments:n,spikes:r}}function ce(){let e=S6(y,P()),t=N();return{pose:oe(v),apply:oe,eyes:function(){b>A.next&&!(j&&[`coil`,`strike`].includes(j.phase))&&te();let e=(b-A.start)/A.slow,t=e<.07?1-n6(e/.07):e<.1?0:n6((e-.1)/.17);return(l?t6(r8,.9,+!!C):1)*(j&&[`coil`,`strike`].includes(j.phase)&&!d?1.1:1)*t}(),gaze:C&&Z(C,t),gape:ae(),roll:P()[4],base:y.angles,grip:{at:Z(e.grip,t),...e.skull},head:Z(e.eyes,t),phase:j?.phase??(T?`watch`:w?`glance`:`idle`)}}function le(e,t=40){let n=r6(l6(e),N()),{grip:r,gap:i,q:a}=ib(y,u,n,ee(n),t);return{point:Z(r,N()),gap:i,angles:a}}return{update(e,n=null,r=t()){v=r,y=x6(v);let i=n&&r6(l6(n),N()),a=Y(1,Math.ceil(e/n8-1e-9));if(e>0)for(let t=0;t<a&&!ie(e/a,i,t===0);t++);return ce()},take(e,{eye:t=null,wait:n=null,patience:r=wb}={}){let i=e=>e?r6(l6(e),N()):null;j={phase:`lean`,since:0,from:P(),home:S6(y,P()).grip,target:i(e),eye:i(t),wait:n,patience:r,locked:!1,contact:!1,done:!1,blinked:!1,at:null,gap:0};let a=j,o=vb.slice(0,vb.indexOf(`lift`)).reduce((e,t)=>e+h[t],0);return{get phase(){return a.phase},get progress(){return a.contact?1:C3(.999,(vb.slice(0,vb.indexOf(a.phase)).reduce((e,t)=>e+h[t],0)+C3(a.since,h[a.phase]))/o)},get locked(){return a.locked},get contact(){return a.contact},get done(){return a.done},get contactPoint(){return a.at&&Z(a.at,N())},get missedBy(){return a.gap},get reach(){return le(Z(a.target,N())).point},set eye(e){a.eye=i(e)}}},keep(){let e=c.keep(),t=[C,w,T,E,O,b,j,v,y],n=[x,S,D,k,A].map(e=>[e,{...e}]);return()=>{e(),[C,w,T,E,O,b,j,v,y]=t;for(let[e,t]of n)Object.assign(e,t)}},letGo(){j=null},stop(){S.fill(0)},rest(e){j=null,M={q:e.slice(),greets:!1},R(e),S.fill(0),F(0,null)},set greets(e){M&&(M.greets=e)},hold(e){let t=nb(y,u,e);return{...S6(y,t),q:t,nape:y.nape,neckLength:y.neckLength,skullLength:y.skullLength}},get basePose(){return v},bend:e=>se(v,S6(y,e)),reachTo:le,posesFor:function(e){let t=r6(l6(e),N()),n=ee(t),r=S6(y,P()).grip,i=z(t,r,n);return[_,_+(d?0:bb),0].map(e=>se(v,S6(y,ib(y,u,Z(t,i,C3(e,o6(r6(r,t)))),n,18).q)))},faceTo:function(e,t=t8){let n=S6(y,nb(y,u,B(r6(l6(e),N()),t))),r=N();return{eyes:Z(n.eyes,r),grip:{at:Z(n.grip,r),...n.skull},pose:se(v,n)}},stretches:function(){let e=[],t=l?[-44,-22,0,22,44]:[-80,-60,-40,-20,0,20,40,60,80];for(let n of t)for(let t of l?[10,17]:[-34,-22,-10]){let r=y.angles[1]+t*X,i=nb(y,u,[n*.5*X,r,n*X,e6(r-12*X,-30*X,14*X),0]),a=S6(y,i),o=N();e.push({turn:i[2],lower:t-(l?10:-22),grip:Z(a.grip,o),eyes:Z(a.eyes,o),angles:i,occiput:Z(a.occiput,o),nape:Z(y.nape,o),back:Z(y.back,o),along:a.skull.along})}return e},origin:N,seconds:{...h,toContact:vb.slice(0,4).reduce((e,t)=>e+h[t],0),total:vb.reduce((e,t)=>e+h[t],0)},fallen:l}}function a8(e,t,n){let r=t.segments.find(e=>e.id===`skull`),i=f6(0,y3(r.end[1]-r.start[1],r.end[0]-r.start[0]),0),a=e=>{let[t,r,a]=[i6(e,i.along),i6(e,i.dorsal),i6(e,i.lateral)];return Z(Z(Z([0,0,0],n.skull.along,t),n.skull.dorsal,r),n.skull.lateral,a)};return{...e,at:Z(n.occiput,a(r6(e.at,r.start))),direction:a(e.direction),lateral:n.skull.lateral}}var o8=[[`femur`,`tibia`,`foot`,`toes`],[`humerus`,`forearm`,`hand`,`fingers`]],s8=.45;function c8(e,t){let n=e.onFours?o8:o8.slice(0,1),r=e.feet??n.flatMap(e=>[`L`,`R`].map(t=>e.map(e=>e+t))),i=Ec.filter(n=>e.poseAt(t).spikes.some(e=>e.id===el[n])),a=(e,[,,t,n])=>{let r=t=>e.segments.find(e=>e.id===t);return C3(r(t).end[1],r(n).end[1])},o=null;for(let n=.2;n<=.5;n+=.01){let i=e.poseAt(t+n*w4),s=Y(...r.map(e=>a(i,e)))+.2*n;(!o||s<o.cost)&&(o={cost:s,ahead:n})}let s=o.ahead*w4,c=2*s,l=0,u=0;return{seconds:c+s8*.6,update(n){l+=n;let o=C3(1,l/c),d=2*s*(o-o**3+o**4/2),f=e.speed*(d-u);u=d;let p=n6((l-c+s8*.4)/s8),m=e.poseAt(t+u,1,p);if(p>0&&!e.feet){for(let e of r)m=u8(m,e,a(m,e)*p);m=nl(m,i)}return{pose:m,dx:f,time:t+u,stopped:p===1}}}}function l8(e,t){let n=Array.from({length:16},(e,n)=>t+n/16*w4),r=n.map(t=>c8(e,t).seconds);return n[r.indexOf(C3(...r))]}function u8(e,[t,n,...r],i){if(i<1e-4)return e;let a=t=>e.segments.find(e=>e.id===t),[o,s]=[a(t),a(n)],[c,l,u]=[o.start,o.end,s.end],d=[u[0],u[1]-i],f=C3(S3(d[0]-c[0],d[1]-c[1]),(o.length+s.length)*.9999),p=w3((u[0]-c[0])*(l[1]-c[1])-(u[1]-c[1])*(l[0]-c[0]))||1,m=y3(d[1]-c[1],d[0]-c[0])+p*v3(e6((o.length**2+f*f-s.length**2)/(2*o.length*f),-1,1)),h=[c[0]+o.length*b3(m),c[1]+o.length*T3(m),c[2]],g=Z(h,s6([d[0]-h[0],d[1]-h[1],0]),s.length),_=r6(g,u);return{...e,segments:e.segments.map(e=>e.id===t?{...e,end:h}:e.id===n?{...e,start:h,end:g}:r.includes(e.id)?{...e,start:Z(e.start,_),end:Z(e.end,_)}:e)}}function d8(e,t){let n=d6(e,-t),r=s6([-n[2],0,n[0]]);return{forward:n,right:r,up:a6(r,n)}}var f8=({projectionMatrix:{elements:e}})=>({width:1/e[0],height:1/e[5],shift:[e[8],e[9]]}),p8=({forward:e,right:t,up:n},[r,i],{width:a,height:o,shift:s})=>Z(Z(e,t,(r+s[0])*a),n,(i+s[1])*o);function m8({position:e,axes:t,lens:n},r){let i=r6(r,e),a=i6(i,t.forward),o=Y(.05,a);return[i6(i,t.right)/(o*n.width)-n.shift[0],i6(i,t.up)/(o*n.height)-n.shift[1],a]}var h8={low:.3,high:8,back:-2.1,front:16},g8=.42,_8=[.95,.93],v8=[.8,.15],y8=1.3;function b8({grab:e,axes:t,lens:n},r,i){let a=0;for(let o of i){let i=r6(o,e),s=i6(i,t.forward);[[i6(i,t.right),n.width,0],[i6(i,t.up),n.height,1]].forEach(([e,t,i])=>{let o=w3(e)||1,c=_8[i]+o*n.shift[i],l=_8[i]-o*r[i];a=Y(a,(_3(e)-c*t*s)/(t*Y(.03,l)),.6-s)})}return a}function x8(e,t,n){let r=1/0;for(let[i,a,o]of[[1,n.low,n.high],[2,n.back,n.front]])t[i]>1e-6&&(r=C3(r,(e[i]-a)/t[i])),t[i]<-1e-6&&(r=C3(r,(e[i]-o)/t[i]));return r*.999}function S8(e,{cursor:t,lens:n,from:r,horns:i=[],bounds:a=h8}){let o=.85/(2*g8*C3(n.width,n.height)),s=y3(r.forward[2],r.forward[0]),c=-Math.asin(e6(s6(r.forward)[1],-1,1)),l=(e,t)=>Y(0,_3(e)-t),u=e.stretches(),d=[];for(let e=-112;e<=112;e+=8)for(let r of[-16,-8,0,8,16,26]){let i=d8(s+e*X,r*X),f=p8(i,t,n);for(let t of u)for(let s of[.82,1,1.25]){let u=o*s,p=Z(t.grip,f,-u);if(p[1]<a.low||p[1]>a.high||p[2]<a.back||p[2]>a.front)continue;let[m,h,g,_]=[t.eyes,t.occiput,t.nape,t.back].map(e=>m8({position:p,axes:i,lens:n},e));if(m[2]<1||h[2]<1||g[2]<.8)continue;let v=c6([t.along[0],0,t.along[2]],[-f[0],0,-f[2]])/X,y=30*(l(m[0],.76)+l(m[1],.72))+6*(l(h[0],.9)+l(h[1],.9))+4*l(g[0],.85)+1.5*l(_[0],1)+.9*l(g[1],1.1)+(_3(v-44)/40)**2+(e/90)**2+.25*((r*X-c)/.3)**2+.5*(t.turn/1.2)**2+.12*(t.lower/12)**2+1.2*(s-1)**2;d.push({cost:y,grab:t.grip,position:p,depth:u,axes:i,ray:f})}}let f=new Map,p=t=>(f.has(t)||f.set(t,e.posesFor(t).flatMap(e=>b6(e,i)).map(t=>Z(t,e.origin()))),f.get(t)),m=null;for(let e of d.sort((e,t)=>e.cost-t.cost)){if(m&&e.cost>=m.cost)break;let r=b8({...e,lens:n},t,p(e.grab)),i=Y(e.depth,C3(r,e.depth*2.3,x8(e.grab,e.ray,a))),o=e.cost+1.2*(i/e.depth-1)**2+8*Y(0,r/i-1);(!m||o<m.cost)&&(m={...e,cost:o,depth:i,position:Z(e.grab,e.ray,-i)})}if(!m)return null;let{cost:h,grab:g,position:_,depth:v,axes:y}=m;return{cost:h,grab:g,position:_,depth:v,axes:y,forward:y.forward,lens:n}}function C8(e,{position:t,axes:n,lens:r,depth:i},a){let o=p8(n,a,r),s=null;for(let n of[1,.9,1.1,.8,1.2,.7]){let r=Z(t,o,i*n),{point:a,gap:c}=e.reachTo(r,20),l=c+.12*_3(n-1);if((!s||l<s.cost)&&(s={cost:l,point:r,touch:a,gap:c}),c<.002)break}return{point:s.point,touch:s.touch,gap:s.gap,short:s.gap<.002?[0,0,0]:r6(s.touch,s.point)}}var w8={spineA:.62,spineB:.58,tailA:.4,tailB:.25,tailC:.15,neck:.33,skull:.21,humerus:.24,forearm:.16,hand:.14,fingers:.12,femur:.34,tibia:.2,foot:.14,toes:.14},T8={gap:.46,clear:.1,facing:66,behind:-5},E8={from:14,tilt:10,droop:6};function ex(e,t,n){let r=r6(n,t);return o6(r6(e,Z(t,r,e6(i6(r6(e,t),r)/i6(r,r),0,1))))}function tx(e,{figure:t,face:n,direction:r,aspect:i,horns:a=[]}){let o=s6(r),s=d8(y3(-o[2],-o[0]),Math.asin(o[1])),c=s6([o[0],0,o[2]]),l=e=>{let t=r6(e,n);return[i6(t,s.right),i6(t,s.up),i6(t,s.forward)]},u=(e,t)=>e.filter((n,r)=>r%Y(1,Math.floor(e.length/t))===0),[d,f]=[u(t,160),u(t,50)],p=d.map(l),m=(e,t)=>[C3(...e.map(e=>e[t])),Y(...e.map(e=>e[t]))],[h,g]=[m(t.map(l),0),m(t.map(l),1)],_=p.reduce((e,t)=>e+t[2],0)/p.length,v=e.basePose.segments.filter(e=>e.id!==`neck`&&e.id!==`skull`).map(e=>({...e,bulk:w8[e.bone]??.2})),y=new Map,b=null;function x(t,r,a,o,u,m){let x=Z([c[0]*b3(t),0,c[2]*b3(t)],s.right,-T3(t)),S=[x[0]*b3(r),T3(r),x[2]*b3(r)],C=Z(Z(Z(n,S,-o),E3,u),c,-m),w=[r,a,C[1].toFixed(3)].join();if(!y.has(w)){let t=e.hold([a*.55,0,a,r,0]),n=e6((C[1]-(t.grip[1]-t.occiput[1])-t.nape[1])/t.neckLength,-1,1);y.set(w,e.hold([a*.55,Math.asin(n),a,r,-.09*w3(a||1)]))}let T=y.get(w),E=y3(S[2],S[0])-y3(T.skull.along[2],T.skull.along[0]),[D,O]=[b3(E),T3(E)],k=e=>[e[0]*D-e[2]*O,e[1],e[0]*O+e[2]*D],A=k(T.grip),j=[C[0]-A[0],0,C[2]-A[2]],M=e=>Z(k(e),j),[N,P,ee,te,F]=[T.grip,T.eyes,T.occiput,T.nape,T.snout].map(M),I=c6(r6(n,P),r6(F,ee))/X,L=o6(r6(n,N)),R=1.4*((L-T8.gap)/.25)**2+(I/24)**2+((t/X-T8.facing)/30)**2+.25*(a/(40*X))**2+.15*((r/X+18)/25)**2;if(b&&R>b.cost)return;let[ne,z,B]=[l(F),l(ee),l(te)],re=l(Z(ee,E3,.24)),V=[C3(h[0],ne[0],z[0]-.1),Y(h[1],ne[0],z[0]+.2)],ie=[C3(g[0],ne[1]-.2),Y(g[1],ne[1]+.15,re[1])],ae=1/Y((V[1]-V[0])/i,ie[1]-ie[0])*Y((h[1]-h[0])/i,g[1]-g[0]);if(R+=9*(1-ae)**2+2.5*(1-ae),R+=6*Y(0,_+.1-B[2])+6*Y(0,_-.35-z[2]),!(b&&R>b.cost)){for(let e of p){let t=Y(0,.2-ex([e[0],e[1],0],[ne[0],ne[1],0],[z[0],z[1],0]));R+=t*12/p.length*8}if(!(b&&R>b.cost)){for(let e of d){let t=C3(ex(e,ee,F)-w8.skull,ex(e,te,ee)-w8.neck);R+=60*Y(0,T8.clear-t)**2,t<0&&(R+=.4)}if(!(b&&R>b.cost)){for(let e of v){let[t,n]=[M(e.start),M(e.end)];R+=3*Y(0,T8.behind-C3(t[2],n[2])+e.bulk),R+=4*Y(0,_-.2-l(t)[2]+e.bulk*.5);for(let r of f)R+=20*Y(0,e.bulk+T8.clear-ex(r,t,n))**2;if(R>(b?.cost??1/0))return}b={cost:R,q:T.q,heading:E,at:[j[0],j[2]],place3:M,share:ae,apart:L,off:I}}}}}for(let e of[66,52,80,38,94,24])for(let t of[-18,-6,-30,4,-42,-56])for(let n of[0,-20,20,-45,45,-70,70])for(let r of[.46,.34,.62])for(let i of[0,.18,.36,-.12])for(let a of[0,.22,.45])x(e*X,t*X,n*X,r,i,a);let S=b6(e.bend(b.q),a).map(b.place3);return{...b,outline:S}}var nx=e=>new H(e[0],e[1],e[2]),rx=(e,t)=>{let[n,r]=[nx(e),nx(t)];return new ce().setFromRotationMatrix(new _e().makeBasis(new H().crossVectors(n,r),n,r))};function ix(e){let{radius:t}=e.geometry.parameters,n=new tn(new Ee(t*ux.size,20),new V({transparent:!0,opacity:0,depthWrite:!1,fog:!1}));return n.visible=!1,n.frustumCulled=!1,n.onBeforeRender=(r,i,a)=>{let o=new H().setFromMatrixPosition(e.matrixWorld),[s,c]=[0,1].map(e=>new H().setFromMatrixColumn(a.matrixWorld,e)),l=new H(0,1,0).transformDirection(e.matrixWorld).add(new H().setFromMatrixPosition(a.matrixWorld).sub(o).normalize().multiplyScalar(ux.towards)).normalize().addScaledVector(c,ux.up).addScaledVector(s,ux.side).normalize();n.matrixWorld.compose(o.addScaledVector(l,t*1.02),new ce().setFromUnitVectors(new H(0,0,1),l),new H(1,1,1))},e.add(n),n}var ax=6,ox={apart:.2,deep:.05,round:.4,reach:.5,from:.03,full:.4,shade:1,least:.006},sx={along:.1,up:-.09,degrees:17},cx=27*X,lx={shade:.74,edges:1.5,floor:2.4,eyes:2},ux={size:.14,up:.18,side:.24,towards:.3};function dx({flesh:e=null,view:t=null,pose:n,style:r=`modern`,placements:i={}}){let a=n.segments.findIndex(e=>e.id===`neck`),o=n.segments.findIndex(e=>e.id===`skull`),{neckLength:s,skullLength:c,angles:l}=x6(n),u=e?.mesh?.skeleton?.bones,d=u?.[o],f=d?function(e,t){return fx.has(e)||fx.set(e,mx(e,t)),fx.get(e)}(e.mesh,{neckAt:a,skullAt:o,pose:n,style:r}):null,p=[];d?.traverse(e=>{e.isMesh&&e.parent.children.length===3&&e.parent.children[0]===e&&p.push({globe:e,rest:e.quaternion.clone()})});let m=new H(0,1,0);for(let{globe:e}of p)e.userData.glint??=ix(e);let h=e=>e&&t?.group.children.find(t=>t.userData.piece===e)||null,g=h(`head`),_=h6.map(e=>[el[e],h(i[e])]).filter(([,e])=>e);function v(e){if(!p.length)return;d.updateWorldMatrix(!0,!1);let t=e&&d.worldToLocal(nx(e));for(let{globe:e,rest:n}of p){if(e.quaternion.copy(n),!t)continue;let r=m.clone().applyQuaternion(n),i=t.clone().sub(e.parent.position).normalize(),a=r.angleTo(i),o=new H().crossVectors(r,i);o.lengthSq()<1e-10||e.quaternion.premultiply(new ce().setFromAxisAngle(o.normalize(),cx*Math.tanh(a/(cx*1.6))))}}let y=null;function b(t){if(!y){let t=e.mesh;for(;t.parent;)t=t.parent;y=[],t.traverse(e=>{(e.isSpotLight&&e.castShadow||e.isHemisphereLight)&&y.push(e)}),e.mesh.onAfterRender=()=>b(0)}for(let e of y)e.isHemisphereLight?(e.userData.floor??=e.groundColor.clone(),e.groundColor.copy(e.userData.floor).multiplyScalar(t6(1,lx.floor,t))):(e.userData.edges??=e.shadow.radius,e.shadow.radius=e.userData.edges*t6(1,lx.edges,t),e.shadow.intensity=t6(1,lx.shade,t))}function x(e){for(let{globe:t}of p)t.userData.iris??=t.material.color.clone(),t.material.color.copy(t.userData.iris).multiplyScalar(t6(1,lx.eyes,e)),t.userData.glint.material.opacity=e,t.userData.glint.visible=e>0}return{dress(t){let{segments:n,spikes:r}=t.pose,[i,d]=[n[a],n[o]],p=e=>s6(r6(e.end,e.start)),m=[[a,i],[o,d]].map(([e,t])=>[e,rx(p(t),t.lateral)]);if(u){for(let[e,t]of m)u[e].quaternion.copy(t);f?.bend(i,d,m[0][1],m[1][1],t,{rest:l,neckLength:s,skullLength:c}),e.eyes=t.eyes,v(t.gaze),x(t.close??0),t.close&&b(t.close)}g&&m.forEach(([,e],t)=>g.children[t]?.quaternion.copy(e));for(let[e,t]of _){let{at:n,direction:i,lateral:a}=r.find(t=>t.id===e);t.children[0].position.copy(nx(n)),t.children[0].quaternion.copy(rx(s6(i),a))}}}}var fx=new WeakMap;function px(e,{neck:t,direction:n,neckAt:r,skullAt:i}){let{position:a,normal:o,aHead:s,skinIndex:c,skinWeight:l}=e.attributes,u=[];for(let e=0;e<a.count;e++){let[o,s]=[0,0];for(let t=e*4;t<e*4+4;t++)c.array[t]===r&&(o+=l.array[t]),c.array[t]===i&&(s+=l.array[t]);if(o<.05)continue;let d=r6([a.getX(e),a.getY(e),a.getZ(e)],t.start),f=i6(d,n),p=Z(d,n,-f),m=y3(p[2],p[1]),h=.32*T3(m*2+f*5)+.22*T3(m*5-f*9+1)+.12*T3(m*9+f*17),g=g3*(f/ox.apart+h),_=S3(b3(g),ox.round);u.push({v:e,share:n6(o*1.4)*(1-.6*s),out:ox.deep*(_-.8),tilt:g3*T3(g)*b3(g)/_*(ox.deep/ox.apart)*ox.shade,lever:a6(n,p).map(e=>e/ox.reach),near:Array.from({length:7},(e,n)=>Y(0,1-_3(f-n/ax*t.length)/ox.reach))})}if(!u.length)return()=>{};let d=u.length,f=(e,t)=>Float32Array.from({length:d*e},(n,r)=>t(u[Math.floor(r/e)],r%e)),p=Uint32Array.from(u,({v:e})=>e),[m,h,g]=[`share`,`out`,`tilt`].map(e=>f(1,t=>t[e])),_=f(3,(e,t)=>e.lever[t]),v=f(7,(e,t)=>e.near[t]),[y,b,x]=[a,o,s].map(({array:e})=>e.slice()),S=new Uint8Array(d),[C,w]=[p[0],p.at(-1)],[T,E]=[new ce,new ce],[D,O]=[new Float32Array(21),new Float32Array(21).fill(9)];return e=>{let t=0;for(let n=0;n<7;n++){T.copy(E.copy(e[n]).invert()).multiply(e[n+1]),T.w<0&&T.set(-T.x,-T.y,-T.z,-T.w);let r=S3(T.x,T.y,T.z),i=r>1e-9?2*y3(r,T.w)/r:2;[D[n*3],D[n*3+1],D[n*3+2]]=[T.x*i,T.y*i,T.z*i];for(let e=n*3;e<n*3+3;e++)t=Y(t,_3(D[e]-O[e]))}if(t<ox.least)return;O.set(D);let[r,i,c]=[a.array,o.array,s.array],[l,u,f]=n;for(let e=0;e<d;e++){let t=0,n=0,a=0;for(let r=0;r<7;r++){let i=v[e*7+r];i!==0&&(t+=D[r*3]*i,n+=D[r*3+1]*i,a+=D[r*3+2]*i)}let o=t*_[e*3]+n*_[e*3+1]+a*_[e*3+2];if(o<=ox.from&&!S[e])continue;let s=m[e]*n6((o-ox.from)/(ox.full-ox.from));S[e]=+(s>0);let d=p[e]*3,C=g[e]*s,w=b[d],T=b[d+1],E=b[d+2],O=h[e]*s;r[d]=y[d]+w*O,r[d+1]=y[d+1]+T*O,r[d+2]=y[d+2]+E*O;let k=w+l*C,A=T+u*C,j=E+f*C,M=Math.sqrt(k*k+A*A+j*j)||1;i[d]=k/M,i[d+1]=A/M,i[d+2]=j/M;let N=p[e]*4;x[N+3]||(c[N+1]=x[N+1]-.4*s)}for(let e of[a,o,s])e.clearUpdateRanges(),e.addUpdateRange(C*e.itemSize,(w-C+1)*e.itemSize),e.needsUpdate=!0}}function mx(e,{neckAt:t,skullAt:n,pose:r,style:i}){let{geometry:a,skeleton:o}=e,{skinIndex:s,skinWeight:c,position:l,aHead:u}=a.attributes;if(!s||!u)return null;let d=o.bones.length,f=o.bones[n],p=Array.from({length:ax},()=>Object.assign(new W,{matrixAutoUpdate:!1})),m=new W,h=new H(-sx.up,sx.along*r.segments[n].length,0);m.position.copy(h),f.add(m),f.parent.add(...p);let{lips:g}=gf(r,i),_=e=>{let t=e6(g.findIndex(([t])=>t>e),0,g.length-1);if(e>=g.at(-1)[0])return g.at(-1)[1];if(t===0)return g[0][1];let[[n,r],[i,a]]=[g[t-1],g[t]];return t6(r,a,(e-n)/(i-n))},v=r.segments[t],y=s6(r6(v.end,v.start)),b=px(a,{neck:v,direction:y,neckAt:t,skullAt:n}),[x,C]=[s.array.slice(),c.array.slice()];for(let e=0;e<l.count;e++){let r=new Map;for(let t=e*4;t<e*4+4;t++)C[t]>0&&r.set(x[t],(r.get(x[t])??0)+C[t]);let[i,a]=[r.get(t),r.get(n)];if(!i&&!a)continue;if(i){let n=e6(i6(r6([l.getX(e),l.getY(e),l.getZ(e)],v.start),y)/v.length*ax-.5,0,5),a=C3(4,Math.floor(n));r.delete(t),r.set(d+a,i*(1-(n-a))),r.set(d+a+1,i*(n-a))}if(a){let[t,i]=[u.getX(e),u.getY(e)],o=i<_(t)?n6((t-sx.along)/.24):0;o>0&&(r.set(n,a*(1-o)),r.set(d+ax,a*o))}let o=[...r].sort((e,t)=>t[1]-e[1]).slice(0,4),s=o.reduce((e,[,t])=>e+t,0);for(let t=0;t<4;t++)[x[e*4+t],C[e*4+t]]=o[t]?[o[t][0],o[t][1]/s]:[0,0]}a.setAttribute(`skinIndex`,new ct(x,4)),a.setAttribute(`skinWeight`,new ct(C,4));let w=[...o.boneInverses,...p.map(()=>o.boneInverses[t].clone()),new _e().makeTranslation(-h.x,-h.y,-h.z).multiply(o.boneInverses[n])];e.bind(new S([...o.bones,...p,m],w),e.bindMatrix),o.dispose();let T=new H(0,1,0),E=[t,n].map(e=>rx(s6(r6(r.segments[e].end,r.segments[e].start)),[0,0,1]).invert());return{bend(e,t,n,r,i,{rest:a,neckLength:o}){m.rotation.z=sx.degrees*X*i.gape*-1;let s=s6(r6(e.end,e.start)),[,c,,l]=i.base,u=d6(0,c),d=rx(u,[0,0,1]).invert().multiply(rx(d6(0,l),[0,0,1])),f=n.clone().multiply(d),h=r.clone().multiply(f.invert()),g=s6(Z(s,r6(u,s),.62)),_=new ce().slerp(h,.5),v=l6(nx(s).applyQuaternion(_)),y=i.roll,x=[rx(u,[0,0,1])];p.forEach((t,r)=>{let i=(r+.5)/ax,[a,c]=[i*i,i*i*i],l=Z(Z(Z(Z([0,0,0],e.start,2*c-3*a+1),g,(c-2*a+i)*o),e.end,3*a-2*c),v,(c-a)*o),u=s6(Z(Z(Z(Z([0,0,0],e.start,6*a-6*i),g,(3*a-4*i+1)*o),e.end,6*i-6*a),v,(3*a-2*i)*o)),d=new ce().setFromUnitVectors(nx(s),nx(u)).multiply(n).multiply(new ce().setFromAxisAngle(T,-y*(i*.9-_6))),f=nx(l).sub(new H(0,i*o,0).applyQuaternion(d));t.matrix.compose(f,d,new H(1,1,1)),t.matrixWorldNeedsUpdate=!0,x.push(d)}),b([...x.map(e=>e.multiply(E[0])),r.clone().multiply(E[1])])}}}var hx={built:.106,pixels:20.27,early:34,lean:y3(8.05,18.6),at:[8.05/20.27,18.6/20.27],held:.37,heldLean:44*X,wings:{along:.24,out:.33}},gx={built:.106,pixels:58,early:58,lean:0,at:[0,.5],held:.31,heldLean:26*X,wings:{along:.5,out:.32}},_x={ahead:.05,up:0,near:.02,share:.12,towards:.12,pull:.7},vx={left:-80,right:24,fallen:[-52,6],near:1.6,far:5},yx=1.45,bx=.4,xx={half:.12,front:.08},Sx=.14,Cx={turn:17*X,beats:36,fades:10};function wx({touch:e=!1}={}){let t=e?gx:hx,n=new oe;n.name=`cursor`,n.visible=!1;let{rim:r,face:i}=(e?yy:_y)(t.built),a={value:0},o=new H,s=[1315086,0xffffff].map(e=>new V({color:e,toneMapped:!1,fog:!1,transparent:!0}));[r,i].forEach((e,r)=>{let i=new tn(e,s[r]);i.castShadow=!0,i.onBeforeRender=(e,r,i)=>{let s=n6(n.scale.x*t.built/t.held);a.value=s*_x.pull/t.built/i.position.distanceTo(n.getWorldPosition(o))},n.add(i)});for(let e of s)e.onBeforeCompile=e=>{e.uniforms.pull=a,e.vertexShader=`uniform float pull;
${e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
  vec4 nearer = projectionMatrix * vec4(mvPosition.xyz / (1.0 + pull * max(0.0, position.y)), 1.0);
  gl_Position.z = nearer.z / nearer.w * gl_Position.w;`)}`};return{group:n,mark:t,lengthAt:(e,n,r,i=t.pixels)=>i*2*e*f8(n).height/r,face(e,r,i,a=.5){n.quaternion.copy(i.quaternion).multiply(new ce().setFromAxisAngle(new H(0,0,1),t.lean)),n.scale.setScalar(r/t.built),n.position.copy(e).addScaledVector(o.set(0,1,0).applyQuaternion(n.quaternion),-r*a)},get opacity(){return n.visible?s[0].opacity:0},set opacity(e){for(let t of s)t.opacity=e;n.visible=e>.003},dispose(){n.removeFromParent();for(let e of[r,i,...s])e.dispose()}}}function Tx(e){let t={x:null,y:null,touch:!1},n=e=>{e.isPrimary&&Object.assign(t,{x:e.clientX,y:e.clientY,touch:e.pointerType===`touch`})},r=[`pointermove`,`pointerdown`];for(let e of r)window.addEventListener(e,n,{capture:!0,passive:!0});return{get touch(){return t.touch},get cursor(){if(t.x===null)return null;let n=e.getBoundingClientRect();return[(t.x-n.left)/n.width*2-1,1-(t.y-n.top)/n.height*2]},dispose(){for(let e of r)window.removeEventListener(e,n,{capture:!0})}}}var Ex=[[0,1,0],[0,-1,0],[1,0,0],[-1,0,0],[0,0,1],[0,0,-1]],e5=.9,t5=1.01,n5=.12,r5=[.2,.02],i5={notice:2.1,flight:1.7},a5={notice:1.1,flight:1.3},o5=.93,s5=1.1,c5=.7;function l5({stage:e,view:t,flesh:n,pose:r,style:i=`modern`,placements:a={},standing:o=r,outcome:s=`walks`,walk:c=null,time:l=0,shape:u=e=>e,advance:d=()=>{},pointer:f=null,audio:p=null,reducedMotion:m=!1,seed:h=1882,touch:g=!1,brisk:_=!1}){let{notice:v,flight:y}=_?a5:i5,{camera:b,controls:x,scene:S}=e,C=e.renderer.domElement,w=f??Tx(C),T=c&&c8(c,l),E=u(T?c.poseAt(l):o),D=null,O=null,k=new H,A=()=>O?k.set(0,0,0):k.copy(t.group.position);A();let j=i8({getPose:()=>E,outcome:s,origin:k,seed:h,reducedMotion:m,brisk:_}),M=dx({flesh:n,view:t,pose:r,style:i,placements:a}),N=wx({touch:g}),{mark:P}=N;S.add(N.group);let ee=0,te=!T,F=null,I=null,L=null,R=null,ne=null,z=0,B=0,re=null,V=null,ie=!1,ae=null,oe=!1,se=!1,le=0,ue=h6.filter(e=>a[e]).map(e=>el[e]),de=x.maxPolarAngle,fe=x.enabled,{cursor:pe}=C.style;C.style.cursor=`default`;let me=()=>{let e=w.cursor;return!e||w.touch&&Y(...e.map(_3))>1?null:e.map(e=>e6(e,-.9,e5))},he=(e,t)=>{let[n,r]=[P.at[0]-Sx*T3(P.lean),P.at[1]-Sx*b3(P.lean)].map(e=>e*t*2);return[e[0]+n/C.clientWidth,e[1]-r/C.clientHeight]},ge=()=>g||w.touch||!me(),ve=()=>ge()?P.early:P.pixels;function ye(){let e=b.getWorldDirection(new H),t=y3(e.z,e.x);return{position:l6(b.position),forward:l6(e),axes:d8(t,-Math.asin(e6(e.y,-1,1))),lens:f8(b)}}function be(){x.dispatchEvent({type:`start`}),x.enabled=!1,Object.assign(x,{minDistance:0,maxDistance:1/0,maxPolarAngle:g3-.05});let e=he(me()??r5,ve());F=S8(j,{cursor:e,lens:f8(b),from:ye(),horns:ue}),le=0;let t=x.target.clone();I={time:0,from:b.position.clone(),target:t,distance:b.position.distanceTo(t)},!oe&&!L&&(oe=Se())}function xe(e){let n=ye(),r=l6(t.group.position),{lateral:i=[0,0,1]}=e.segments.find(e=>e.id===`skull`),a=b6(e).flatMap(e=>[Z(e,i,n5),Z(e,i,-.12)]);return[...b6(e,ue),...a].some(e=>{let[t,i,a]=m8(n,Z(e,r));return a<.05||Y(_3(t),_3(i))>t5})}function Se(){let e=j.keep(),t=[F,I,L,ae,z,B,le,E],[n,r,i]=[b.position,b.quaternion,x.target].map(e=>e.clone()),[a,o]=[me(),ve()],s=!F&&c&&c8(c,l);[F,I,se]=[F&&{...F},I&&{...I},!0];let d=xe(ae?.pose??E);for(let e=F?4:v;e>0&&!d&&(!L||L.phase===`lean`);e-=1/30)s&&(E=u(s.update(1/30).pose)),F&&Ce(1/30,a,o),ae=j.update(1/30,we(a,o).target,E),d=xe(ae.pose);return e(),[F,I,L,ae,z,B,le,E]=t,se=!1,b.position.copy(n),b.quaternion.copy(r),x.target.copy(i),b.updateMatrixWorld(),d}function Ce(e,t,n){let r=he(t??r5,n),{short:i,gap:a}=C8(j,F,r);(le=a>c5?le+e:0)>.25&&!se?be():a>.002&&a<=c5&&(F.position=Z(F.position,i)),Te(e,r)}function we(e,t){if(!F||I.time<y*.55){let t=ae?nx(ae.head):b.position.clone().add(b.getWorldDirection(new H)),n=e||F?function(e,t,n){let r=new H(t[0],t[1],.5).unproject(e).sub(e.position).normalize(),i=e.position.distanceTo(n);return r.multiplyScalar(i-e6(.32*i,.8,3.4)).add(e.position)}(b,e??r5,t):b.position;return{target:n,pointed:l6(n)}}let n=ye(),r=F.depth+i6(r6(F.position,n.position),n.axes.forward),i=C8(j,{...n,depth:r},he(e??r5,t));return L||=(se||p?.breath(),j.take(i.touch,{eye:b.position,wait:()=>!at()})),{target:i.touch,pointed:i.point}}function Te(e,n){Object.assign(x,{minDistance:0,maxDistance:1/0});let r=p8(F.axes,n,F.lens);if(ae){let e=b6(ae.pose,ue).map(e=>Z(e,l6(t.group.position))),i=Z(F.position,r,F.depth);B=e6(C3(b8({...F,grab:i},n,e),F.depth*2.3,x8(i,r,h8))-F.depth,0,1/0)}z+=(B-z)*(m||!I.time?1:1-x3(-e*(B>z?7:2.6)));let i=nx(Z(F.position,r,-z)),a=nx(F.forward);I.time+=e;let o=m?1:C3(1,I.time/y),s=o*o*o*(o*(6*o-15)+10);I.behind&&b.position.addScaledVector(b.getWorldDirection(new H),I.behind),o<1?(b.position.lerpVectors(I.from,i,s),x.target.lerpVectors(I.target,i.addScaledVector(a,F.depth),s)):(b.position.lerp(i,I.landed?1-x3(-e*5):1),I.landed=!0,I.steady=b.position.distanceTo(i)<.03,x.target.copy(b.position).addScaledVector(a,F.depth)),b.lookAt(x.target),b.updateMatrixWorld(),oe&&ae&&Ee(e)}function Ee(e){let{position:n,axes:r,lens:i}=ye(),a=-1/0;for(let e of b6(ae.pose,ue)){let o=r6(Z(e,l6(t.group.position)),n);[[r.right,i.width],[r.up,i.height]].forEach(([e,t],n)=>{let s=i6(o,e),c=w3(s)||1;a=Y(a,s*c/((_8[n]+c*i.shift[n])*t)-i6(o,r.forward))})}let o=n6(I.time/.7);I.short??=Y(0,a),a-=I.short*(1-o);let s=Y(.01,t6(...v8,n6((I.time-y)/.8))*o),c=C3(s*Math.log1p(x3(a/s)),F.depth*y8),{behind:l=0}=I;I.behind=c>l?c:t6(l,c,1-x3(-e*3.5)),I.closing=I.behind-c,b.position.addScaledVector(nx(r.forward),-I.behind),b.updateMatrixWorld()}function et(){let e=f8(b),n=b.clone(),[r,i]=j.fallen?vx.fallen:[vx.left,vx.right],a=j.faceTo(n.position);for(let o=0;o<6;o++){let o=nx(a.eyes).lerp(nx(a.grip.at),.6),s=n.position.clone().sub(o),c=e6(y3(s.z,s.x),r*X,i*X),l=e6(y3(s.y,S3(s.x,s.z)),-3*X,7*X),u=[new H(T3(c),0,-b3(c)),new H(0,1,0)],d=b6(a.pose,ue).slice(1).map(e=>nx(e).add(t.group.position)),{at:f,tip:p,across:m}=tt(a.grip,n);d.push(f,f.clone().addScaledVector(p,P.held));for(let e of[-1,1])d.push(f.clone().addScaledVector(p,P.wings.along*P.held).addScaledVector(m,e*P.wings.out*P.held));let[[h,g],[_,v]]=u.map(e=>{let t=d.map(t=>t.clone().sub(o).dot(e));return[C3(...t),Y(...t)]}),y=e6(Y((g-h)/2/(.78*e.width),(v-_)/2/(.72*e.height*(1-_3(e.shift[1]))))+.45,vx.near,vx.far);o.addScaledVector(u[0],(h+g)/2).addScaledVector(u[1],(_+v)/2),n.position.set(b3(c)*b3(l),T3(l),T3(c)*b3(l)).multiplyScalar(y).add(o),n.position.y=Y(n.position.y,.35),n.position.z=Y(n.position.z,h8.back),n.lookAt(o),n.updateMatrixWorld(),a=j.faceTo(n.position),ne={camera:n,target:o,time:0,from:b.position.clone(),aim:x.target.clone()}}}function tt(e,t){let n=t.position.clone().sub(nx(e.at)).normalize(),[r,i]=[0,1].map(e=>new H().setFromMatrixColumn(t.matrixWorld,e)),a=r.clone().multiplyScalar(-T3(P.heldLean)).addScaledVector(i,b3(P.heldLean)).addScaledVector(n,_x.towards).normalize(),o=new H().crossVectors(a,n).normalize(),s=new ce().setFromRotationMatrix(new _e().makeBasis(o,a,new H().crossVectors(o,a))),c=e6(3*n.dot(nx(e.lateral)),-1,1);return{turn:s,at:nx(e.at).addScaledVector(nx(e.along),_x.ahead).addScaledVector(nx(e.dorsal),_x.up).addScaledVector(nx(e.lateral),c*_x.near).addScaledVector(a,-_x.share*P.held),tip:a,across:o,facing:n}}function nt(e){let t=ne;t.time+=e;let{lift:n}=j.seconds,r=m?Number(t.time>n*.6):n6(t.time/(n+.45)),[i,a]=[t.from,t.camera.position].map(e=>e.clone().sub(t.target)),[o,s]=[i,a].map(e=>S3(e.x,e.z)),c=y3(i.z,i.x),l=y3(T3(y3(a.z,a.x)-c),b3(y3(a.z,a.x)-c)),u=t6(o,s,r);b.position.set(b3(c+l*r)*u,t6(i.y,a.y,r),T3(c+l*r)*u).add(t.target),x.target.lerpVectors(t.aim,t.target,r),b.lookAt(x.target),b.updateMatrixWorld()}function rt(e){if(m)return;let{group:n}=N;n.updateMatrixWorld(!0);let r=b6(e,ue).map(e=>nx(e).add(t.group.position));r.push(n.localToWorld(new H(0,P.built,0)));for(let e of r)e.applyMatrix4(b.matrixWorldInverse);let{elements:i}=b.projectionMatrix,a=e=>.012*Math.log1p(x3(e/.012))*n6(ne.time/.3),o=a(y3(i[8]-o5,i[0])-C3(...r.map(e=>y3(e.x,-e.z)))),s=a(Y(...r.map(e=>y3(e.y,-e.z)))-y3(i[9]+o5,i[5])),c=b.position.distanceTo(x.target);b.rotateOnWorldAxis(new H(0,1,0),o),b.rotateX(s),x.target.copy(b.position).addScaledVector(b.getWorldDirection(new H),c),b.updateMatrixWorld()}let it=()=>Object.assign(x,{enabled:fe,maxPolarAngle:de}),at=()=>I?.landed&&_3(B-z)<.03&&I.steady&&!(I.closing>.1);function ot(e){p?.boneSeat(.2);let t=rx(e.grip.along,e.grip.lateral).clone().invert(),n=b.position.clone().sub(N.group.position),r=C3(xx.half/_3(n.dot(nx(e.grip.lateral))),xx.front/Y(1e-6,n.dot(nx(e.grip.along))));N.group.position.addScaledVector(n,r),N.group.scale.multiplyScalar(1-r),R={time:0,at:N.group.position.clone().sub(nx(e.grip.at)).applyQuaternion(t),turn:t.multiply(N.group.quaternion),scale:N.group.scale.x}}function st(e,t){R.time+=e;let n=rx(t.grip.along,t.grip.lateral);if(R.time<yx||!R.seat){let{turn:e,at:r,facing:i}=tt(t.grip,ne?.camera??b),a=n.clone().invert();Object.assign(R,{seat:a.clone().multiply(e),corner:r.sub(nx(t.grip.at)).applyQuaternion(a),facing:i})}let r=R.turn.clone().slerp(R.seat,n6(R.time/bx)),i=n6((R.time-Cb.tug)/(Cb.again[2]-Cb.tug)),a=R.at.clone().lerp(R.corner,i);N.group.quaternion.copy(n).multiply(r),m||N.group.quaternion.premultiply(new ce().setFromAxisAngle(R.facing,Cx.turn*T3(R.time*Cx.beats)*x3(-R.time*Cx.fades))),N.group.position.copy(a.applyQuaternion(n)).add(nx(t.grip.at)),N.group.scale.setScalar(t6(R.scale,P.held/P.built,n6((R.time-.05)/.4)))}return(E.limbs||Se())&&(function(){let n=l6(t.group.position),r=E.segments.flatMap(({bone:e,start:t,end:n})=>[t,n].flatMap(t=>Ex.map(n=>Z(t,n,w8[e])))),i=[b6(E,ue),b6(j.faceTo(b.position,0).pose,ue)].flat(),a=[...r,...i].map(([e,t,r])=>nx(Z([e,Y(0,t),r],n)));e.frame(a,b.position.clone().sub(x.target))}(),oe=!!E.limbs||!Se()),{attention:j,get phase(){return L?L.phase:F?`approach`:`notice`},get contact(){return!!L?.contact},get done(){return ie||!!L?.done},skip(){ie=!0},vanish(e=null){V??={time:0,watch:e&&l6(e),opacity:N.opacity},L?.contact||j.letGo()},meet({points:e,face:n,direction:i}){for(;!te;){let e=T.update(1/30);E=u(e.pose),te=e.stopped}T&&rl(E).spineA>E8.from&&(E=u(v4({...E8,spikeSockets:Ec,limbs:r.limbs})));let{width:a,height:o,shift:s}=f8(b);D??={at:t.group.position.clone(),turn:t.group.rotation.y},O={face:nx(l6(n)),greets:!1},A(),j.update(0,null,E);let c=tx(j,{figure:e.map(l6),face:l6(n),direction:l6(i),aspect:a/(o*(1-_3(s[1]))),horns:ue});return t.group.rotation.y=-c.heading,t.group.position.set(c.at[0],t.group.position.y,c.at[1]),j.rest(c.q),V={time:s5,watch:null,opacity:0},N.opacity=0,it(),{points:c.outline.map(([e,n,r])=>nx([e,E.outline?n+t.group.position.y:n,r])),get greets(){return O.greets},set greets(e){O.greets=e}}},update(e){if(ee+=e,!te){let t=T.update(e);E=u(t.pose),te=t.stopped,d(t.dx,t.time)}A();let r=me(),i=ve();!F&&te&&ee>(m?C3(1.4,v):v)&&be(),F&&!V&&!L?.locked&&Ce(e,r,i);let o,s=null;O?(t.group.updateMatrixWorld(!0),j.greets=O.greets,o=t.group.worldToLocal((O.greets?b.position:O.face).clone())):V?o=V.watch:{target:o,pointed:s}=we(r,i),ne&&!V&&nt(e);let c=!!L?.locked,l=!!L?.contact,f=j.update(e,o,E);f.close=O?0:.6*n6(ee/.8)+.4*n6((I?.time??0)/y),ae=f,t.update(f.pose,a),n.update(f.pose),M.dress(O?{...f,gaze:f.gaze&&l6(t.group.localToWorld(nx(f.gaze)))}:f);let p=C.clientHeight;if(R)st(e,f),ne&&!V&&rt(f.pose);else if(F&&!V&&(ge()||L?.locked)){L?.locked&&!c&&(document.body.classList.add(`taken`),re={from:s,to:o,time:0}),re&&(re.time+=e);let t=nx(re?Z(re.from,r6(re.to,re.from),n6(re.time/(j.seconds.strike*.7))):s??l6(o)),n=t.clone().sub(b.position).dot(b.getWorldDirection(new H));N.face(t,N.lengthAt(n,b,p,i),b,Sx),N.opacity=L?.locked?1:n6(I.time/.5)}if(L?.contact&&!l&&(ot(f),et(),L.eye=ne.camera.position),V){let t=V.time;V.time+=e,N.opacity=V.opacity*(1-n6((V.time-s5*.5)/(s5*.5))),t<s5&&V.time>=s5&&(V.watch&&!O&&j.letGo(),it())}return f},dispose(){document.body.classList.remove(`taken`),C.style.cursor=pe,N.dispose(),f||w.dispose(),D&&(t.group.position.copy(D.at),t.group.rotation.y=D.turn),it()}}}var{abs:u5,cos:d5,max:f5,min:p5,sin:m5,sqrt:h5,PI:g5}=Math,_5=(e,t,n=0)=>h5(e*e+t*t+n*n),v5=(e,t,n)=>e<t?t:e>n?n:e,y5=(e,t,n)=>e+(t-e)*n,b5=e=>e*e*(3-2*e);function Q(e,t,n){let r=n-u5(e-t);return(e<t?e:t)-(r>0?r*r/(4*n):0)}function x5(e,t,n){let r=n-u5(e+t);return(e>-t?e:-t)+(r>0?r*r/(4*n):0)}function S5(e,t,n,r,i,a,o,s,c){let l=(e-r)/o,u=(t-i)/s,d=(n-a)/c,f=h5(l*l+u*u+d*d),p=h5(l*l/(o*o)+u*u/(s*s)+d*d/(c*c));return p<1e-6?-p5(o,s,c):f*(f-1)/p}function $(e,t,n,r,i,a,o,s,c,l,u){let d=o-r,f=s-i,p=c-a,m=((e-r)*d+(t-i)*f+(n-a)*p)/(d*d+f*f+p*p);m=m<0?0:m>1?1:m;let h=e-r-d*m,g=t-i-f*m,_=n-a-p*m;return h5(h*h+g*g+_*_)-(l+(u-l)*m)}function C5(e,t,n,r,i,a,o,s,c,l,u,d=1.9){return $(e,t,n*d,r,i,a*d,o,s,c*d,l,u)*.72}function w5(e,t,n,r,i,a,o,s,c,l){let u=u5(e-r)-o+l,d=u5(t-i)-s+l,f=u5(n-a)-c+l,p=f5(u,0),m=f5(d,0),h=f5(f,0);return h5(p*p+m*m+h*h)+p5(f5(u,d,f),0)-l}function T5(e){let t=e[0][0],n=e.at(-1)[0],r=new Float64Array(162),i=e.map((t,n)=>{if(n===0||n===e.length-1)return 0;let r=(t[1]-e[n-1][1])/(t[0]-e[n-1][0]),i=(e[n+1][1]-t[1])/(e[n+1][0]-t[0]);return r*i<=0?0:2*r*i/(r+i)});for(let a=0,o=0;a<=160;a++){let s=t+(n-t)*a/160;for(;o<e.length-2&&s>e[o+1][0];)o++;let[c,l]=e[o],[u,d]=e[o+1],f=u-c,p=(s-c)/f;r[a]=l*(1+2*p)*(1-p)**2+i[o]*f*p*(1-p)**2+d*p*p*(3-2*p)+i[o+1]*f*p*p*(p-1)}r[161]=r[160];let a=160/(n-t);return e=>{let n=v5((e-t)*a,0,160),i=n|0;return r[i]+(r[i+1]-r[i])*(n-i)}}var E5=(e,t,n,r)=>m5(e*r+1.3)*m5(t*r*.7+.4)*m5(n*r*1.1+2.1);function e7(e,t,n,r,i,a,o){let s=.5+.5*m5(t*21+2*m5(n*9+r*13))*m5(n*15+1.7+2*m5(r*17-t*11)),c=y5(.12,1,i**1.35)*y5(.8,1.12,s)*(1+.85*a),l=y5(.93,1.06,s)+.05*a;e.color.push(c*l*o[0],c*o[1],c*(2-l)*y5(.86,1,i)*o[2])}var t7=[1,1,1],n7=[1.75,1.5,1.15],r7=[1.12,1.02,.9],i7=()=>({position:[],normal:[],color:[],index:[]});function a7(e){let t=new vt;for(let n of[`position`,`normal`,`color`])t.setAttribute(n,new ct(new Float32Array(e[n]),3));let n=e.position.length/3>65535?Uint32Array:Uint16Array;return t.setIndex(new ct(new n(e.index),1)),t}function o7(e,t,n){let r=typeof n==`function`?n:()=>n,i=[e];for(;i.at(-1)<t;)i.push(i.at(-1)+r(i.at(-1)));return i}var s7=Uint8Array.of(0,1,2,3,4,5,6,7,0,2,1,3,4,6,5,7,0,4,1,5,2,6,3,7),c7=4;function l7(e,{x:t,y:n,z:r,reach:i=1,tone:a=t7}){let o=t.length,s=n.length,c=r.length+1,l=o*s,u=new Float32Array(l*c),d=e=>e.reduce((t,n,r)=>r?f5(t,n-e[r-1]):0,0),f=f5(d(t),d(n),d(r));for(let i=0;i<r.length;i+=c7){let a=p5(i+c7,r.length)-1;for(let c=0;c<s;c+=c7){let d=p5(c+c7,s)-1;for(let s=0;s<o;s+=c7){let p=p5(s+c7,o)-1,m=e((t[s]+t[p])/2,(n[c]+n[d])/2,(r[i]+r[a])/2),h=_5(t[p]-t[s],n[d]-n[c],r[a]-r[i])/2+f,g=u5(m)>h*1.2;for(let f=i;f<=a;f++)for(let i=c;i<=d;i++)for(let a=s,c=s+o*i+l*(f+1);a<=p;a++,c++)u[c]=g?m:e(t[a],n[i],r[f])}}}u.copyWithin(0,l,l*2);let p=e=>{let t=e[0],n=256/(e.at(-1)-t),r=new Uint16Array(257);for(let i=0,a=0;i<=256;i++){for(;a<e.length-2&&t+i/n>=e[a+1];)a++;r[i]=a}return i=>{let a=r[(i-t)*n|0];return a<e.length-2&&i>e[a+1]&&a++,a}},m=[-r[0],...r],[h,g,_]=[p(t),p(n),p(m)],[v,y,b]=[t,n,m].map(e=>e.at(-1));function x(e,r,i){if(i<0&&(i=-i),e<=t[0]||r<=n[0]||e>=v||r>=y||i>=b)return 1e3;let a=h(e),s=g(r),c=_(i),d=(e-t[a])/(t[a+1]-t[a]),f=(r-n[s])/(n[s+1]-n[s]),p=(i-m[c])/(m[c+1]-m[c]),x=a+o*s+l*c,S=u[x]+(u[x+1]-u[x])*d,C=u[x+o]+(u[x+o+1]-u[x+o])*d,w=u[x+l]+(u[x+l+1]-u[x+l])*d,T=u[x+l+o]+(u[x+l+o+1]-u[x+l+o])*d,E=S+(C-S)*f;return E+(w+(T-w)*f-E)*p}let S=i7(),{position:C,normal:w,index:T}=S,E=e=>m[e],D=[0,1,o,o+1,l,l+1,l+o,l+o+1],O=new Int32Array(l*c).fill(-1),k=[],A=.0016*i,j=0;for(let r=0;r<c-1;r++)for(let c=0;c<s-1;c++)for(let s=0;s<o-1;s++){let d=s+o*c+l*r,f=0;if(u[d]<0&&(f|=1),u[d+1]<0&&(f|=2),u[d+o]<0&&(f|=4),u[d+o+1]<0&&(f|=8),u[d+l]<0&&(f|=16),u[d+l+1]<0&&(f|=32),u[d+l+o]<0&&(f|=64),u[d+l+o+1]<0&&(f|=128),f===0||f===255)continue;let p=0,m=0,h=0,g=0;for(let e=0;e<24;e+=2){let t=s7[e],n=s7[e+1];if((f>>t&1)==(f>>n&1))continue;let r=u[d+D[t]],i=r/(r-u[d+D[n]]);m+=(t&1)+((n&1)-(t&1))*i,h+=(t>>1&1)+((n>>1&1)-(t>>1&1))*i,g+=(t>>2&1)+((n>>2&1)-(t>>2&1))*i,p++}let _=t[s+1]-t[s],v=n[c+1]-n[c],y=E(r+1)-E(r),b=t[s]+_*m/p,T=n[c]+v*h/p,M=r?E(r)+y*g/p:0,N=e(b+A,T-A,M-A),P=e(b-A,T-A,M+A),ee=e(b-A,T+A,M-A),te=e(b+A,T+A,M+A),F=N-P-ee+te,I=ee+te-N-P,L=r?P+te-N-ee:0,R=h5(F*F+I*I+L*L);if(R<A*.4){let e=e=>u[d+D[e]];F=e(1)+e(3)+e(5)+e(7)-e(0)-e(2)-e(4)-e(6),I=e(2)+e(3)+e(6)+e(7)-e(0)-e(1)-e(4)-e(5),L=r?e(4)+e(5)+e(6)+e(7)-e(0)-e(1)-e(2)-e(3):0,(R=h5(F*F+I*I+L*L))||(F=R=1)}F/=R,I/=R,L/=R;let ne=.5*p5(_,v,y),z=v5((N+P+ee+te)/4/(R/(4*A)),-ne,ne);b-=F*z,T-=I*z,M-=L*z;let B=.008*i,re=.34*(1-v5(x(b+F*B,T+I*B,M+L*B)/B,0,1))+.38*(1-v5(x(b+F*B*2.6,T+I*B*2.6,M+L*B*2.6)/(B*2.6),0,1))+.42*(1-v5(x(b+F*B*6,T+I*B*6,M+L*B*6)/(B*6),0,1)),V=B*1.4,ie=v5(x(b-F*V,T-I*V,M-L*V)/V+1,0,1);C.push(b,T,M),w.push(F,I,L),e7(S,b,T,M,v5(1.04-re*1.15,0,1),ie,a),O[d]=j,k.push(r?0:-1),j++}let M=(e,t)=>{let n=C[e*3]-C[t*3],r=C[e*3+1]-C[t*3+1],i=C[e*3+2]-C[t*3+2];return n*n+r*r+i*i},N=(e,t,n,r,i)=>{let[a,o,s,c]=M(e,n)>M(t,r)?[t,n,r,e]:[e,t,n,r];i?T.push(a,s,o,a,c,s):T.push(a,o,s,a,s,c)};for(let e=1;e<c-1;e++)for(let t=1;t<s-1;t++)for(let n=1;n<o-1;n++){let r=n+o*t+l*e,i=u[r]<0;i!==u[r+1]<0&&N(O[r-o-l],O[r-l],O[r],O[r-o],!i),i!==u[r+o]<0&&N(O[r-1-l],O[r-1],O[r],O[r-l],!i),i!==u[r+l]<0&&N(O[r-1-o],O[r-o],O[r],O[r-1],!i)}let P=T.length;for(let e=0,t=j;e<j;e++)k[e]===-1?k[e]=e:(k[e]=t++,C.push(C[e*3],C[e*3+1],-C[e*3+2]),w.push(w[e*3],w[e*3+1],-w[e*3+2]),S.color.push(S.color[e*3],S.color[e*3+1],S.color[e*3+2]));for(let e=0;e<P;e+=3)T.push(k[T[e]],k[T[e+2]],k[T[e+1]]);return S}function u7(e,t,n=null,r=1){let i=e.position.length/3,a=[0,0,0],o=[0,0,0];for(let i=0;i<t.position.length;i+=3){for(let n=0;n<3;n++)a[n]=t.position[i+n],o[n]=t.normal[i+n],e.color.push(t.color[i+n]*r);n?.(a,o);let s=_5(o[0],o[1],o[2])||1;e.position.push(a[0],a[1],a[2]),e.normal.push(o[0]/s,o[1]/s,o[2]/s)}for(let n of t.index)e.index.push(i+n);return e}function d7(e,t,n,r){let i=d5(r),a=m5(r),o=e[t]*i-e[n]*a;e[n]=e[t]*a+e[n]*i,e[t]=o}function f7(e,t,{capStart:n=!0,capEnd:r=!0,shadeAt:i=()=>1,tone:a=t7}={}){let o=e.position.length/3,s=t[0].length,c=t.flat(),l=e=>[0,1,2].map(t=>e.reduce((e,n)=>e+n[t],0)/s);n&&c.push(l(t[0])),r&&c.push(l(t.at(-1)));let u=[];for(let e=0;e<t.length-1;e++)for(let t=0;t<s;t++){let[n,r]=[e*s+t,e*s+(t+1)%s];u.push(n,r,r+s,n,r+s,n+s)}let d=(t.length-1)*s;for(let e=0;e<s;e++){let i=(e+1)%s;n&&u.push(t.length*s,i,e),r&&u.push(c.length-1,d+e,d+i)}let f=c.map(()=>[0,0,0]);for(let e=0;e<u.length;e+=3){let[t,n,r]=[c[u[e]],c[u[e+1]],c[u[e+2]]],i=[(n[1]-t[1])*(r[2]-t[2])-(n[2]-t[2])*(r[1]-t[1]),(n[2]-t[2])*(r[0]-t[0])-(n[0]-t[0])*(r[2]-t[2]),(n[0]-t[0])*(r[1]-t[1])-(n[1]-t[1])*(r[0]-t[0])];for(let t=0;t<3;t++)for(let n=0;n<3;n++)f[u[e+t]][n]+=i[n]}c.forEach((n,o)=>{let l=_5(f[o][0],f[o][1],f[o][2])||1;e.position.push(...n),e.normal.push(f[o][0]/l,f[o][1]/l,f[o][2]/l);let u=o<t.length*s?o/s|0:o===c.length-1&&r?t.length-1:0;e7(e,...n,i(u/(t.length-1),o%s),.12,a)});for(let t of u)e.index.push(o+t)}var p7={half:.55,waist:.76};function m7(e,t,n,r,i,a=p7.waist){let o=t/p7.half,s=a+(1-a)*o*o;return x5((h5(e*e/(i*i)+n*n/(r*r))-s)*p5(r,i),p7.half-u5(t),.09)}function h7(e,t,n){n=u5(n);let r=m7(e,t,n,.6,.66,.8);r=Q(r,w5(e,t,n,.74,-.06,0,.26,.3,.22,.1),.12),r=Q(r,$(e*1.5,t,n,.5,0,.45,.42,.14,1.04,.17,.1)/1.25,.1),r=Q(r,$(e,t,n,.92,-.2,.15,1.08,-.68,.17,.11,.07),.08);let i=.08+.36*(e-.9),a=b5(v5((e-1.6)/.8,0,1)),o=w5(e,t-i,n,1.6,0,0,.8,.2+.1*a,.08+.06*a,.07)*.9;return r=Q(r,o,.12),r=p5(r,$(e,t,n,-.7,.5,.2,-1.1,.64,.05,.13,.12)),r=Q(r,$(e,t,n*2,-1.12,.65,0,-1.7,.88,0,.19,.23)*.6,.08),x5(r,_5(e-.76,n)-.11,.03)}var g7={dorsal:[function(e,t,n){n=u5(n);let r=m7(e,t,n,.62,.62);r=Q(r,w5(e,t,n,.78,0,0,.34,.36,.3,.1),.14),r=Q(r,$(e*1.5,t,n,1.42,.02,.2,1.72,.1,.98,.2,.13)/1.25,.14),r=Q(r,$(e,t,n,.98,-.2,.2,1,-.6,.24,.12,.09),.08),r=Q(r,$(e,t,n,1.16,.15,.15,1.12,.62,.2,.12,.09),.08);let i=.1+.12*(e-1),a=b5(v5((e-1.7)/.7,0,1));return r=Q(r,w5(e,t-i,n,1.7,0,0,.7,.29+.05*a,.075+.06*a,.07),.12),x5(r,_5(e-.8,n)-.15,.04)},{x:o7(-.72,2.5,e=>e<1.2?.215:e<2?.42:.18),y:o7(-.82,.82,.22),z:o7(.06,1.15,e=>e<.3?.13:.27)}],cervical:[function(e,t,n){n=u5(n);let r=m7(e,t,n,.7,.6,.72);return r=Q(r,S5(e,t,n,0,-.48,0,.46,.24,.5),.05),r=x5(r,S5(e,t,n,0,.66,0,.44,.24,.48),.05),r=Q(r,w5(e,t,n,.68,0,0,.26,.4,.38,.12),.14),r=Q(r,$(e,t,n,.75,-.2,.36,.86,-.66,.5,.16,.11),.1),r=Q(r,$(e,t,n,.92,.1,.3,1.06,.7,.46,.18,.14),.12),r=Q(r,$(e,t,n,.95,.1,0,1.1,.34,0,.12,.09),.12),r=Q(r,$(e,t,n,.35,-.1,.5,.1,0,.92,.16,.12),.12),r=Q(r,$(e,t,n,.08,-.16,.9,-.1,.66,.86,.13,.1),.08),x5(r,_5(e-.72,n)-.17,.04)},{x:o7(-.78,1.35,.225),y:o7(-.95,1,.24),z:o7(.09,1.2,.19)}],caudal:[h7,{x:o7(-2,2.5,e=>e>1.1&&e<2?.42:.225),y:o7(-.85,1.2,.225),z:o7(.06,1.2,e=>e<.3?.13:.28)}],midTail:[h7,{x:o7(-2,2.5,e=>e>1?.5:.33),y:o7(-.85,1.25,.28),z:o7(.062,1.2,e=>e<.2?.16:.3)}],tailTip:[function(e,t,n){n=u5(n);let r=m7(e,t,n,.6,.62,.72);return r=Q(r,$(e,t,n,.6,-.5,.05,1.15,.45,0,.13,.08),.16),p5(r,$(e,t,n,-.72,.5,0,-1.1,.85,0,.09,.06))},{x:o7(-1.3,1.4,.32),y:o7(-.8,1.2,.37),z:o7(.11,.9,.24)}]},_7=new Map;function v7(e){if(!_7.has(e)){let[t,n]=g7[e];_7.set(e,l7(t,{...n,reach:9}))}return _7.get(e)}var y7={spineA:{kind:`dorsal`,spine:[1,1]},spineB:{kind:`dorsal`,spine:[1,.86]},neck:{kind:`cervical`,spine:[1,1]},tailA:{kind:`caudal`,spine:[1,.86],chevron:[.95,.4],side:[1,.72]},tailB:{kind:`midTail`,spine:[.86,.45],chevron:[.42,.02],side:[.72,.5]},tailC:{kind:`tailTip`,spine:[1,.2],chevron:[1,.1]}},b7=.68,x7=(e,t)=>f5(4,Math.round(e/(t*1.25)));function S7(e,t,n,r){let{kind:i,spine:a,chevron:o=[1,1],side:s=[1,1]}=y7[t],c=t.startsWith(`tail`),l=v7(i),u=x7(n,r),d=n/u;for(let t=0;t<u;t++){let i=(t+.5)/u,f=r*(c?y5(1,b7,i):1),p=d/(p7.half*2*1.06),[m,h,g]=[a,o,s].map(([e,t])=>y5(e,t,i)),_=.035*m5(t*12.9+n*7),v=1+.035*m5(t*7.7+n*3),y=i*n;u7(e,l,(e,t)=>{e[0]>.9?(e[0]=.9+(e[0]-.9)*m*v,t[0]/=m):e[0]<-.62&&(e[0]=-.62+(e[0]+.62)*h,t[0]/=h),(e[2]>.45||e[2]<-.45)&&(e[2]=Math.sign(e[2])*(.45+(u5(e[2])-.45)*g)),e[2]+=_*e[0]*.5;let n=c?1:-1;e[0]*=f*n,e[1]=y+e[1]*p*n,e[2]*=f,t[0]*=n,t[1]*=f/p*n},1+.07*m5(t*5.3+r*90))}}function C7(e,t,n,r){let i=t.startsWith(`tail`)?1:-1,a=e=>i>0?y5(1,b7,e):1;for(let t=0;t<6;t++)for(let o of[-1,1])for(let s of[0,1,2]){let c=v5((t+s*.37)/6,.015,.72),l=p5(c+.31+.05*m5(t*5+s),.985),[u,d]=[1.32+.24*s,1.52+.24*s];f7(e,[0,.3,.7,1].map(e=>{let f=y5(c,l,e),p=r*a(f),m=p*(y5(u,d,s===1?1-e:e)+.05*m5(t*9+s*4+e*5)),h=p*(.15+.035*s+.03*m5(e*7+t)),g=.0058*(1-.6*u5(2*e-1));return[0,1,2].map(e=>{let t=e/3*2*g5;return[i*m+g*d5(t),f*n,o*h+g*m5(t)]})}),{capStart:!1,capEnd:!1,tone:r7,shadeAt:()=>.8})}}var w7=e=>1-.32*e,T7=[0,.04,.08,.13,.19,.29,.42,.56,.7,.83,.94,1],E7=T5([[0,.021],[.05,.013],[.14,.022],[.25,.019],[.5,.021],[.8,.02],[.94,.024],[.98,.019],[1,.009]]),e9=T5([[0,.022],[.05,.014],[.13,.026],[.2,.017],[.5,.012],[.85,.01],[.98,.009],[1,.004]]);function t9(e,t,n,r,i,a){let o=.98*r,s=.45*r,c=new ut([new H(-n*.55,t,n*.45),new H(-n*1.02,t-.004,n*1.05),new H(o*.15,t-.03,s*.84),new H(o*.55,t-.075,s),new H(o*.92,t-.035,s*.12)]),l=new H,u=new H,d=new H,f=new H;f7(e,T7.map(e=>{c.getPoint(e*i,l),c.getTangent(e*i,u),d.set(0,1,0).addScaledVector(u,-u.y).normalize(),f.crossVectors(u,d);let t=[];for(let n=0;n<6;n++){let i=n/6*2*g5*-a,o=E7(e)*(.8+.25*r)*d5(i),s=e9(e)*(.8+.25*r)*m5(i)*(m5(i)*a>0?.75:1);t.push([l.x+d.x*o+f.x*s,l.y+d.y*o+f.y*s,a*(l.z+d.z*o+f.z*s)])}return t}),{shadeAt:e=>y5(.55,.92,b5(v5(e*4,0,1)))})}function n9(e,t,n,r){let i=x7(n,r),a=t===`spineB`;for(let t=a?0:4;t<(a?i-1:i);t++){let o=(t+.5)/i,s=a?w7(o):.2+.8*o,c=a?y5(.84,.95,b5(v5(o/.6,0,1))):y5(.66,.82,(o-.45)/.5);for(let t of[-1,1])t9(e,o*n,r,s,c,t)}}function r9(e){let t=e=>.9*w7(e),[n,r]=[t(.78),.78*e],[i,a]=[t(.42)-.02,.42*e];return l7((e,t,o)=>{o=u5(o);let s=S5(e,t,o,n,r,.075,.026,.16,.062);return(s=Q(s,$(e,t,o,n+.02,r-.08,.08,i,a,.13,.024,.013),.04))+.002*E5(e,t,o,70)},{x:o7(t(1)-.06,t(.36)+.05,.018),y:o7(a-.05,r+.2,.026),z:o7(.007,.17,.016)})}var i9={length:.85,radius:.17},a9=T5([[.2,-.15],[.3,-.153],[.4,-.142],[.5,-.123],[.6,-.107],[.68,-.094],[.74,-.08],[.79,-.058],[.825,-.028],[.845,.01],[.86,.04]]),o9=T5([[.2,.03],[.3,.036],[.4,.046],[.52,.05],[.64,.044],[.69,.04],[.75,.062],[.82,.082],[.86,.084]]),s9=T5([[.2,.076],[.3,.07],[.4,.052],[.5,.042],[.6,.036],[.7,.034],[.78,.036],[.86,.02]]),c9=T5([[.2,.098],[.3,.096],[.4,.085],[.5,.072],[.6,.06],[.68,.05],[.74,.05],[.8,.053],[.86,.03]]),l9=T5([[.2,.06],[.3,.062],[.4,.062],[.5,.056],[.6,.048],[.68,.042],[.74,.049],[.8,.052],[.86,.03]]);function u9(e,t,n){let r=a9(t),i=o9(t),a=v5((e-r)/(i-r),0,1),o=a<.6?y5(s9(t),c9(t),b5(a/.6)):y5(c9(t),l9(t),b5((a-.6)/.4)),s=y5(.03,.01,a),c=u5(e-(r+i)/2)-(i-r)/2+s,l=n-o+s;return(_5(f5(c,0),f5(l,0))+p5(f5(c,l),0)-s)*.88}var d9={x:-.021,y:.707,long:.083,high:.032,tilt:.3},f9={x:-.066,y:.272,rx:.062,ry:.06},p9=[[[.05,.69],[.012,.635],[-.03,.55],[-.085,.43]],[[-.068,.62],[-.1,.47],[-.12,.34]],[[.046,.45],[.012,.415],[-.012,.35]],[[-.035,.4],[-.085,.43]]].flatMap(e=>e.slice(1).flatMap((t,n)=>[...e[n],...t]));for(let e of[.47,.515,.565,.61])p9.push(.017,e,.0171,e+.004);function m9(e,t){let n=1;e+=.0025*m5((e+t)*130);for(let r=0;r<p9.length;r+=4){let i=p9[r+2]-p9[r],a=p9[r+3]-p9[r+1],o=e-p9[r],s=t-p9[r+1],c=v5((o*i+s*a)/(i*i+a*a),0,1),l=(o-i*c)*(o-i*c)+(s-a*c)*(s-a*c);l<n&&(n=l)}return n>24e-5?0:.0024*Math.exp(-n/45e-6)}function h9(e,t,n){let r=x5(u9(e,t,n),t-.285,.02);if(r=f5(r,t-.838),t>.32&&t<.71&&u5(r)<.02&&n>.025&&(r+=m9(e,t)),r=x5(r,S5(e,t,n,.068,.47,0,.05,.23,.036),.012),r=x5(r,S5(e,t,n,-.06,.3,0,.06,.12,.046),.02),t>.57){r=Q(r,S5(e,t,n,.034,.783,0,.05,.064,.061),.03);let i=$(e,t,n,.054,.69,.042,.075,.765,.05,.008,.0115);i=p5(i,$(e,t,n,.075,.765,.05,.088,.816,.029,.0115,.0115)),i=p5(i,$(e,t,n,.088,.816,.029,.094,.841,0,.0115,.0125)),r=Q(r,i,.026),r=x5(r,S5(e,t,n,.105,.748,0,.046,.072,.036),.012);let a=d5(d9.tilt),o=m5(d9.tilt),s=(t-d9.y)*a+(e-d9.x)*o,c=(e-d9.x)*a-(t-d9.y)*o,l=d9.high*(1+.28*v5(s/d9.long,-1,1));r=x5(r,(_5(s/d9.long,c/l)-1)*l*.9,.02)}return t<.48&&(r=x5(r,S5(e,t,n,-.032,.408,.09,.011,.019,.03),.01)),r}function g9(e,t,n){n=u5(n);let r=h9(e,t,n);if(t>.47)return r+.0011*E5(e,t,n,95);r=x5(r,(_5((e-f9.x)/f9.rx,(t-f9.y)/f9.ry)-1)*.058,.012),r=Q(r,w5(e,t,n,-.139,.245,0,.014,.085,.074,.012),.022),r=Q(r,S5(e,t,n,-.072,.105,0,.056,.1,.038),.02),r=Q(r,$(e,t,n,-.142,.2,0,-.128,.045,0,.012,.013),.03),r=Q(r,S5(e,t,n,-.012,.02,0,.028,.028,.03),.03),r=Q(r,$(e,t,n,-.055,.06,0,-.022,.33,0,.014,.008),.02),r=Q(r,$(e*.6,t,n,-.056,.036,.02,-.05,.026,.088,.017,.015),.02),r=Q(r,C5(e,t,n,-.085,.024,.09,-.025,.03,.098,.017,.008),.012),r=Q(r,C5(e,t,n,-.134,.212,.076,-.055,.186,.1,.027,.015),.022),r=Q(r,C5(e,t,n,-.055,.186,.1,.02,.186,.108,.015,.024),.014),r=Q(r,C5(e,t,n,-.133,.205,.08,-.116,.04,.086,.017,.021),.018),r=Q(r,C5(e,t,n,-.11,.042,.085,-.01,.058,.087,.022,.017),.014),r=Q(r,C5(e,t,n,-.01,.058,.087,.078,.078,.087,.017,.022),.012),r=Q(r,$(e,t,n,.081,.079,.074,.081,.079,.102,.0135,.012),.02),r=Q(r,C5(e,t,n,.03,.085,.096,.044,.15,.106,.024,.026),.016);let i=C5(e,t,n,.05,.13,.105,.046,.2,.109,.027,.032);return i=Q(i,C5(e,t,n,.036,.2,.108,.018,.29,.1,.029,.025),.02),i=Q(i,C5(e,t,n,.018,.29,.1,0,.39,.079,.026,.02),.02),r=Q(r,i,.012),(r=Q(r,$(e,t,n,-.113,.335,.08,-.108,.232,.096,.0105,.0065),.008))+.0011*E5(e,t,n,95)}var _9=T5([[0,.088],[.07,.1],[.12,.092],[.2,.076],[.27,.086],[.4,.09],[.6,.088],[.7,.094],[.78,.098]]),v9=T5([[0,.114],[.07,.136],[.15,.158],[.25,.173],[.4,.17],[.55,.157],[.66,.146],[.78,.13]]),y9=T5([[0,.084],[.08,.09],[.2,.084],[.35,.069],[.5,.053],[.65,.034],[.78,.014]]),b9=T5([[0,.011],[.08,.014],[.2,.017],[.5,.0175],[.7,.015],[.78,.012]]),x9=[.1,.08];function S9(e,t,n){n=u5(n);let r=_9(t),i=v9(t),a=b9(t),o=u5(e-(r+i)/2)-(i-r)/2+a*.9,s=n-y9(t)-.006*(1-(e-r)/(i-r)*1.6),c=(_5(f5(o,0),s)-a)*.9;if(c=x5(f5(c,t-.76),t-.012,.014),c=Q(c,$(e,t,n*1.4,.11,.205,.115,.012,.222,.118,.026,.017)*.8,.022),c=x5(c,S5(e,t,n,.086,.08,.088,.018,.022,.03),.008),t<.58)return c+.0011*E5(e,t,n,95);let l=$(e,t,n,.1,.675,.033,.092,.745,.034,.009,.0115);l=p5(l,$(e,t,n,.092,.745,.034,.082,.793,.023,.0115,.011)),l=p5(l,$(e,t,n,.082,.793,.023,.079,.807,0,.011,.011));let u=S5(e,t,n,.107,.742,0,.03,.064,.037);return u=Q(u,$(e,t,n,.133,.64,.01,.117,.74,0,.013,.013),.03),u=x5(u,S5(e,t,n,.083,.735,0,.034,.064,.027),.01),(c=Q(c,Q(u,l,.02),.014))+.0011*E5(e,t,n,95)}function C9(){let e=i7(),t=[[0,.38],[.4,.5],[.78,.42],[1,.14]],n=[[-1,0],[-.4,.12],[.12,.26],[1,0],[0,-.1]];return f7(e,t.map(([e,t])=>n.map(([n,r])=>[e,n*t,r*(1-.6*e)+.12*e*e])).map(e=>e.toReversed()),{capStart:!1,tone:n7,shadeAt:e=>y5(.42,1,e)}),e}function w9(e,t,{from:n,to:r,count:i,height:a,place:o}){let s=(r-n)/i;for(let c=0;c<i;c++){let l=(c+.5)/i,u=y5(n,r,l),d=a*(.68+.32*m5(g5*v5(l*.9+.08,0,1)))*(1+.13*m5(c*4.1+a*300)),f=s*(1.22+.08*m5(c*2.3)),p=1+.16*m5(c*3.7+1);for(let n of[-1,1]){let{x:r,z:i,down:a,splay:c}=o(u);u7(e,t,(e,t)=>{e[0]*=d,e[1]*=f*n,e[2]*=s*.9,t[0]/=d/f,t[1]*=n,d7(e,0,2,c),d7(t,0,2,c),a<0&&(e[0]=-e[0],e[1]=-e[1],t[0]=-t[0],t[1]=-t[1]),e[0]+=r,e[1]+=u,e[2]=n*(e[2]+i),t[2]*=n},p)}}}function T9(e,t){let n=.0097,r=l7(g9,{x:o7(-.172,.112,n),y:o7(-.02,.866,e=>e>.42&&e<.58?.0135:n),z:o7(n/2,.136,n)}),i=l7(S9,{x:o7(-.014,.19,.0112),y:o7(-.012,.85,e=>e>.27&&e<.66?.017:.0112),z:o7(.0052,.118,.0112)}),a=C9();w9(r,a,{from:.3,to:.655,count:22,height:.034,place:e=>({x:o9(e)-.006,z:l9(e)-.016,down:1,splay:.1})}),w9(i,a,{from:.262,to:.655,count:22,height:.03,place:e=>({x:_9(e)+.006,z:y9(e)-.004,down:-1,splay:-.12})}),u7(r,i,(e,t)=>{e[0]-=x9[0],e[1]-=x9[1],d7(e,0,1,-.032),d7(t,0,1,-.032),e[0]+=x9[0],e[1]+=x9[1]});let[o,s]=[t/i9.radius,e/i9.length];return u5(o-1)+u5(s-1)<1e-6?r:u7(i7(),r,(e,t)=>{e[0]*=o,e[1]*=s,e[2]*=o,t[1]*=o/s})}var E9=(e,t,n,r,i,a=1/0)=>o7(e,t,o=>y5(r,n,b5(v5(f5(1-p5(o-e-i,t-o-i)/i,1.6-u5(o-a)/i),0,1))));function eS(e,t,n,{fine:r=.18,coarse:i=.6,zone:a=1.4,x:o=[-1.2,1.2],y:s=[-.2,.2],z:c=1.15,reach:l=1.5,crest:u}={}){return l7(e,{x:o7(o[0]*n,o[1]*n,r*n),y:E9(s[0]*n,t+s[1]*n,r*n,i*n,a*n,u),z:o7(.06*n,c*n,e=>e<.25*n?.12*n:r*n*1.15),reach:l*n/.1})}var tS={length:1,radius:.36};function nS(){let e=T5([[0,.35],[.14,.36],[.5,.25],[.84,.32],[1,.27]]),t=T5([[0,.32],[.14,.31],[.5,.2],[.84,.27],[1,.22]]);return l7((n,r,i)=>{i=u5(i);let a=e(r),o=t(r),s=(_5(n/o,i/a)-1)*o*.9;return s=x5(s,p5(r-.01,.99-r),.16),x5(s,_5(i,r-1.1)-.17,.12)},{x:o7(-.44,.44,.145),y:o7(-.1,1.2,.165),z:o7(.07,.5,.135),reach:6})}function rS(){let e=T5([[0,.24],[.15,.27],[.45,.37],[.7,.34],[.88,.22],[1,.02]]),t=T5([[0,.3],[.2,.27],[.6,.15],[1,.02]]);return l7((n,r,i)=>{i=u5(i);let a=e(r),o=t(r),s=(_5(n<.1?(.1-n)/(o+.1):((n-.1)/.13)**2,i/a)-1)*p5(a,.2)*.8;return s=f5(s,.02-r,r-1),s=x5(s,$(n,r,i,.05,.25,.42,.1,.8,.4,.06,.05),.05),x5(s,S5(n,r,i,-.04,-.12,0,.24,.2,.26),.05)},{x:o7(-.42,.36,.13),y:o7(-.1,1.15,.17),z:o7(.065,.55,.13),reach:6})}var iS={toes:[[.34,.25,.41],[.29,.2,.15,.36],[.24,.17,.13,.11,.35]],fingers:[[.32,.24,.44],[.3,.24,.46],[.32,.26,.42]]};function aS(e,t,n){let r=i7(),i=nS(),a=rS();return iS[e].forEach((e,o)=>{let{spread:s,reach:c}=gc(o,3,t),l=0;e.forEach((t,u)=>{let d=u===e.length-1,f=t*c,p=n*.42*(d?.92:.98-.08*u)/tS.radius,m=l,h=-.1*n*m5(g5*v5((l+f/2)/c,0,1));u7(r,d?a:i,(e,t)=>{e[0]=e[0]*p+h,e[1]=m+e[1]*f*.985,e[2]*=p,t[1]*=p/f,d7(e,1,2,s),d7(t,1,2,s),e[2]+=s*n*1.4},1+.08*m5(o*5+u*3)),l+=f})}),r}function oS(e,{front:t,back:n,thick:r,extra:i,step:a=.026}){let o=T5(t),s=T5(n),c=T5(r),l=[p5(...t.map(e=>e[1]))-.03,f5(...n.map(e=>e[1]))+.03];return l7((t,n,r)=>{r=u5(r);let a=n/e,[l,u]=[o(a),s(a)],d=v5(u5(t-(l+u)/2)/f5((u-l)/2,.001),0,1),f=p5(c(a),(u-l)/2)*(.7+.3*d*d),p=(_5(f5(u5(t-(l+u)/2)-(u-l)/2+f,0),r)-f)*.86;return p=x5(p,p5(n+.012,e+.012-n),.03),i&&(p=i(p,t,n,r)),p+.0016*E5(t,n,r,55)},{x:o7(l[0],l[1],a),y:o7(-.05,e+.05,a*1.25),z:o7(.007,.13,e=>e<.035?.014:.024),reach:1.3})}var sS=[{widths:[.05,.17,.06],build:e=>oS(e,{front:[[0,-.03],[.15,-.085],[.32,-.12],[.5,-.115],[.66,-.075],[.8,-.02],[.92,.012],[1,.03]],back:[[0,.025],[.12,.075],[.26,.1],[.34,.165],[.4,.15],[.46,.085],[.52,.13],[.57,.15],[.63,.07],[.75,.035],[.9,.055],[1,.05]],thick:[[0,.015],[.3,.022],[.46,.036],[.6,.022],[1,.013]],extra:(t,n,r,i)=>{let a=$(n,r,i,.135,.33*e,0,.075,.42*e,0,.034,.03);return a=p5(a,$(n,r,i,.075,.42*e,0,.12,.555*e,0,.03,.03)),Q(t,a,.03)}})},{widths:[.07,.06,.11],build:e=>l7((t,n,r)=>{r=u5(r);let i=$(t,n,r*.8,-.05,.02,0,-.03,e-.08,0,.026,.02);i=p5(i,$(t,n,r*.8,.05,.02,0,.035,e-.08,0,.026,.02)),i=Q(i,$(t,n,r*.8,-.045,e*.62,0,.045,e*.62,0,.018,.018),.03);let a=_5(_5(t,r)-.074,n-e+.055)-.021;return Q(i,a,.03)+.0016*E5(t,n,r,60)},{x:o7(-.115,.125,.023),y:o7(-.04,e+.03,.026),z:o7(.0105,.12,.021),reach:1.2})},{widths:[.08,.03,.055],build:e=>oS(e,{front:[[0,-.085],[.08,-.06],[.17,-.055],[.25,-.075],[.31,-.04],[.5,-.03],[.8,-.032],[.92,-.038],[1,-.022]],back:[[0,.075],[.08,.05],[.2,.018],[.5,.012],[.8,.018],[.93,.036],[1,.04]],thick:[[0,.032],[.15,.022],[.5,.019],[.85,.018],[1,.026]]})},{widths:[.08,.045,.1],build:e=>oS(e,{front:[[0,-.07],[.12,-.05],[.32,-.036],[.6,-.062],[.85,-.092],[1,-.07]],back:[[0,.075],[.12,.06],[.32,.036],[.6,.06],[.85,.092],[1,.07]],thick:[[0,.03],[.25,.02],[.7,.012],[1,.012]],extra:(t,n,r,i)=>{let a=S5(n,r,i,.03,.1*e,0,.018,.026,.1);return x5(Q(t,$(n,r,i,.05,.05,0,.13,-.02,0,.018,.012),.02),a,.01)}})},{widths:[.13,.055,.1],build:e=>oS(e,{front:[[0,-.105],[.06,-.118],[.25,-.072],[.5,-.045],[.68,-.05],[.8,-.098],[.88,-.1],[1,-.075]],back:[[0,.085],[.06,.112],[.25,.07],[.5,.045],[.7,.05],[.85,.075],[.95,.092],[1,.08]],thick:[[0,.01],[.2,.014],[.55,.022],[.85,.026],[1,.036]],extra:(t,n,r,i)=>Q(t,$(n,r,i,-.055,.72*e,0,-.03,.2*e,0,.026,.012),.03)})},{widths:[.1,.1,.05],build:e=>oS(e,{front:[[0,-.085],[.18,-.08],[.34,-.05],[.5,.004],[.66,-.008],[.84,-.05],[1,-.03]],back:[[0,.08],[.14,.066],[.32,.085],[.55,.1],[.8,.085],[1,.02]],thick:[[0,.034],[.3,.022],[1,.013]],extra:(t,n,r,i)=>x5(t,S5(n,r,i,.01,.26*e,0,.018,.02,.2),.01)})}],cS=new Map;function lS(e,t){return cS.has(e)||cS.set(e,a7(t())),cS.get(e)}var uS={femur:function(e,t){let n=T5([[0,.55],[.1,.6],[.22,.5],[.4,.45],[.6,.44],[.78,.5],[.9,.62],[1,.55]]);return eS((r,i,a)=>{a=u5(a);let o=i/e,s=(_5((r- -.16*t*m5(g5*v5(o,0,1)))*.96,a*1.06)-n(o)*t)*.92;return s=x5(s,p5(i-.5*t,e-.5*t-i),.2*t),s=Q(s,S5(r,i,a,.26*t,.56*t,0,.66*t,.6*t,.62*t),.16*t),s=Q(s,S5(r,i,a,-.38*t,.78*t,0,.56*t,.68*t,.48*t),.1*t),s=Q(s,$(r,i,a,-.92*t,.72*t,0,-.62*t,2.3*t,0,.17*t,.12*t),.16*t),s=x5(s,$(r,i,a*.4,-.76*t,.1*t,0,-.72*t,1.25*t,0,.05*t,.03*t),.08*t),s=Q(s,$(r,i,a*1.5,.2*t,.36*e,0,.9*t,.485*e,0,.24*t,.19*t)*.75,.2*t),s=Q(s,$(r,i,a*1.5,.15*t,.52*e,0,.88*t,.485*e,0,.22*t,.19*t)*.75,.12*t),s=Q(s,$(r,i,a*1.5,.35*t,.44*e,0,.8*t,.478*e,0,.3*t,.2*t)*.75,.1*t),s=Q(s,S5(r,i,a,-.05*t,e-.55*t,.44*t,.8*t,.56*t,.42*t),.12*t),s=Q(s,S5(r,i,a,.62*t,e-.62*t,.42*t,.46*t,.5*t,.32*t),.12*t),s=x5(s,$(r,i,a,-.95*t,e-1.3*t,0,-.85*t,e+.1*t,0,.12*t,.24*t),.16*t),(s=x5(s,$(r,i,a,+t,e-1.4*t,0,.75*t,e+.1*t,0,.12*t,.24*t),.12*t))+.02*t*E5(r,i,a,5.5/t)},e,t,{coarse:.75,crest:.475*e})},tibia:function(e,t){let n=T5([[0,.7],[.08,.72],[.22,.52],[.45,.4],[.7,.4],[.86,.52],[1,.62]]),r=T5([[0,1],[.2,.98],[.5,1],[.8,1.12],[1,1.36]]),i=eS((i,a,o)=>{o=u5(o);let s=a/e,c=(_5(i*1.05,o/r(s))-n(s)*t)*.85;return c=x5(c,p5(a-.35*t,e-.45*t-a),.2*t),c=Q(c,S5(i,a,o,.28*t,.42*t,.42*t,.7*t,.42*t,.44*t),.12*t),c=Q(c,$(i,a,o*1.5,-.8*t,.42*t,0,-.3*t,.3*e,0,.3*t,.16*t)*.75,.24*t),c=Q(c,$(i,a,o,.02*t,e-.44*t,0,.02*t,e-.4*t,.5*t,.42*t,.42*t),.1*t),c=x5(c,_5(a-e-.1*t,o)-.2*t,.16*t),(c=x5(c,S5(i,a,o,-.75*t,e-+t,0,.32*t,.5*t,.5*t),.2*t))+.02*t*E5(i,a,o,5/t)},e,t,{fine:.2,coarse:.75}),a=T5([[0,.3],[.06,.34],[.2,.2],[.6,.15],[.9,.17],[1,.24]]);return f7(i,[0,.03,.08,.16,.3,.5,.7,.86,.95,1].map(n=>{let r=a(n)*t*(n===0||n===1?.7:1),i=y5(-.2,-.42,n)*t-.06*t*m5(g5*n),o=y5(.98,.6,n)*t-.08*t*m5(g5*n);return Array.from({length:8},(a,s)=>{let c=s/8*2*g5;return[i+1.3*r*d5(c),y5(.35*t,e-.35*t,n),o-.62*r*m5(c)]})}),{shadeAt:(e,t)=>t>0&&t<4?.4:.95}),i},foot:function(e,t){let n=T5([[0,.42],[.15,.36],[.45,.29],[.75,.32],[.9,.43],[1,.36]]);return eS((r,i,a)=>{a=u5(a);let o=i/e,s=y5(1.5,1,b5(v5(o*1.8,0,1))),c=(_5(r/s,a)-n(o)*t)*.85;c=x5(c,p5(i-.05*t,e-.01*t-i),.3*t);let l=y5(.5,.72,o*o)*t,u=(_5(r/s,a-l)-n(o*1.05)*t*.92)*.85;return u=x5(u,p5(i-.05*t,e*.95-i),.3*t),c=p5(c,u),c=Q(c,S5(r,i,a,0,.2*t,.16*t,.72*t,.22*t,.72*t),.1*t),c=Q(c,$(r,i,a,.02*t,e-.36*t,0,.02*t,e-.36*t,.16*t,.36*t,.36*t),.06*t),x5(c,_5(a,i-e-.06*t)-.12*t,.1*t)+.015*t*E5(r,i,a,5/t)},e,t,{fine:.15,coarse:.6,zone:1,z:1.2,y:[-.1,.1],x:[-.95,.95]})},humerus:function(e,t){let n=T5([[0,.6],[.1,.6],[.3,.46],[.5,.37],[.7,.37],[.88,.52],[1,.55]]);return eS((r,i,a)=>{a=u5(a);let o=i/e,s=(_5((r-.12*t*m5(2*g5*v5(o,0,1)))*1.04,a)-n(o)*t)*.92;return s=x5(s,p5(i-.42*t,e-.5*t-i),.2*t),s=Q(s,S5(r,i,a,.3*t,.5*t,0,.62*t,.52*t,.62*t),.16*t),s=Q(s,$(r,i,a*1.3,-.4*t,.07*e,0,-.86*t,.33*e,0,.26*t,.17*t)*.8,.24*t),s=Q(s,$(r,i,a*1.3,-.3*t,.42*e,0,-.84*t,.33*e,0,.2*t,.17*t)*.8,.16*t),s=Q(s,S5(r,i,a,-.4*t,.25*e,0,.4*t,.16*e,.17*t),.1*t),s=Q(s,S5(r,i,a,0,e-.5*t,.46*t,.6*t,.51*t,.42*t),.12*t),s=x5(s,S5(r,i,a,.72*t,e-+t,0,.36*t,.6*t,.3*t),.16*t),(s=x5(s,S5(r,i,a,-.72*t,e-.9*t,0,.36*t,.6*t,.26*t),.16*t))+.02*t*E5(r,i,a,5/t)},e,t,{fine:.2,coarse:.7,crest:.35*e})},forearm:function(e,t){let n=T5([[0,.5],[.12,.47],[.35,.31],[.65,.25],[.82,.29],[.94,.42],[1,.4]]),r=T5([[0,.42],[.08,.42],[.3,.25],[.6,.23],[.82,.31],[.94,.45],[1,.42]]);return eS((i,a,o)=>{o=u5(o);let s=v5(a/e,0,1),c=.1*t*m5(g5*s),l=(_5(i-y5(.42,.44,s)*t-c,o*.95)-n(s)*t)*.9;l=x5(l,p5(a-.2*t,e-.02*t-a),.42*t),l=Q(l,S5(i,a,o,.56*t,-.05*t,0,.4*t,.62*t,.42*t),.2*t),l=x5(l,_5(i+.1*t,a+.24*t)-.44*t,.12*t);let u=(_5(i+y5(.5,.42,s)*t+c,o*.92)-r(s)*t)*.9;return u=x5(u,p5(a-.2*t,e-.02*t-a),.42*t),p5(l,u)+.018*t*E5(i,a,o,5/t)},e,t,{fine:.19,coarse:.65,y:[-.8,.1],z:.75,x:[-1.15,1.2]})},hand:function(e,t){let n=T5([[0,.3],[.3,.33],[.6,.24],[.86,.33],[1,.32]]);return eS((r,i,a)=>{a=u5(a);let o=i/e,s=x5((_5(r*.9,a)-n(o)*t)*.9,p5(i-.12*e,e-.01*t-i),.24*t),c=y5(.5,.62,o)*t;return s=p5(s,x5((_5(r*.9,a-c)-n(o*1.04)*t*.95)*.9,p5(i-.12*e,e*.96-i),.24*t)),s=Q(s,S5(r,i,a,.02*t,.12*e,.34*t,.52*t,.33*t,.42*t),.06*t),s=Q(s,S5(r,i,a,-.06*t,.27*e,.5*t,.38*t,.3*t,.36*t),.08*t),(s=x5(s,_5(a-.06*t,i-.24*e)-.03*t,.08*t))+.02*t*E5(r,i,a,5/t)},e,t,{fine:.15,coarse:.36,zone:1,z:1.05,y:[-.15,.1],x:[-.8,.8]})}};function dS(e,t,n){if(uS[e])return uS[e](t,n);if(iS[e])return aS(e,t,n);if(e===`skull`)return T9(t,n);let r=i7();return S7(r,e,t,n),(e===`spineA`||e===`spineB`)&&n9(r,e,t,n),e===`spineB`&&u7(r,r9(t)),(e===`spineA`||e===`spineB`||e===`tailA`)&&C7(r,e,t,n),r}function fS({bone:e,length:t,radius:n}){return lS(`${e}|${t}|${n}`,()=>dS(e,t,n))}function pS(e,t){let n=sS.find(e=>e.widths.every((e,n)=>u5(e-t[n])<1e-9)),[r,i,a]=t;return lS(`strut|${e.toFixed(6)}|${t}`,()=>n?n.build(e):oS(e,{front:[[0,-r],[.5,-i],[1,-a]],back:[[0,r],[.5,i],[1,a]],thick:[[0,r*.26],[1,a*.26]]}))}function mS({length:e,radius:t}){return lS(`spike|${e}|${t}`,()=>{let n=i7(),r=[];for(let n=0;n<=34;n++){let i=n/34,a=1-(1-i)*(1-.15*i),o=.5+.5*m5(i*74+1.4*m5(i*9)),s=(1-a**1.35)**.92*(1-.045*o*(1-i)),c=.1*f5(0,1-u5(i-.07)/.07),l=t*(s*.93+c)+.0012,u=-.95*t*a**1.7;r.push(Array.from({length:14},(t,n)=>{let r=n/14*2*g5,o=1-.075*f5(0,1-u5(u5(m5(r))-1)*7)-.02*m5(r*6+1),s=1+.05*f5(0,1-i*6)*m5(r*5+i*40);return[u+l*d5(r)*o*s,a*e-.04,-l*.82*m5(r)*o*s]}))}return f7(n,r,{shadeAt:e=>v5(.5+e*3.2,0,1)*(.74+.26*(.5+.5*m5(e*74+1.4*m5(e*9))))}),n})}var hS=new H(0,0,1);function gS(e,t,n,r=null){let i=new H(...n).sub(new H(...t)).normalize(),a=new H().crossVectors(i,r?new H(...r):hS).normalize(),o=new H().crossVectors(a,i);e.position.set(...t),e.quaternion.setFromRotationMatrix(new _e().makeBasis(a,i,o))}var _S={modern:{back:7031340,belly:0xc09a6a,stripe:2759184,stripes:.85,beak:3680283,beakAmount:.92,beakTop:-.012,scales:[[42,.0024],[105,.0014],[260,6e-4]],folds:[.062,.0026],rough:.68,iris:9064214},statue:{back:4936517,belly:7633002,stripe:3093803,stripes:0,beak:3355690,beakAmount:.7,beakTop:-.002,stone:!0,scales:[[13,.011],[34,.0045],[160,7e-4]],folds:[.095,.006],rough:.86,iris:0x9c8a4a},upright:{back:3420207,belly:8679516,stripe:1512470,stripes:.35,beak:2892832,beakAmount:.92,beakTop:-.014,scales:[[40,.003],[110,.0014],[280,5e-4]],folds:[.04,.0025],rough:.55,iris:0xc08a2a}},vS=`
  float front = uGrow * 1.6 - aSkin.z * 0.6;
  float grown = smoothstep(0.0, 1.0, clamp(front, 0.0, 1.0));
  vec3 transformed = mix(aCore, position + aHeap.xyz * heapNow, grown);
`,yS=32,bS=8,xS=8,SS=3.1;function CS(e,t,n,r){let i=new ie(e,t,t,t);return i.format=n,i.minFilter=r,i.magFilter=lt,i.wrapS=i.wrapT=i.wrapR=h,i.generateMipmaps=r!==lt,i.unpackAlignment=1,i.needsUpdate=!0,i}var wS=(()=>{let e=1854,t=()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/2**32,n=Uint8Array.from({length:yS**3},()=>t()*256),r=Float32Array.from({length:bS**3*3},()=>.14+.72*t()),i=new Uint8Array(64**3*4),a=603.075/SS;for(let e=0,t=0;e<64;e++)for(let n=0;n<64;n++)for(let o=0;o<64;o++,t+=4){let s=(o+.5)/xS,c=(n+.5)/xS,l=(e+.5)/xS,u=.4225,d=0,f=0,p=0;for(let e=0;e<8;e++){let t=Math.round(s)-1+(e&1),n=Math.round(c)-1+(e>>1&1),i=Math.round(l)-1+(e>>2),a=(((i&7)*bS+(n&7))*bS+(t&7))*3,o=t+r[a]-s,m=n+r[a+1]-c,h=i+r[a+2]-l,g=o*o+m*m+h*h;g>=u||(u=g,d=o,f=m,p=h)}i[t]=127.5+d*a,i[t+1]=127.5+f*a,i[t+2]=127.5+p*a,i[t+3]=255*(1-u/.4225)}return{dice:CS(n,yS,A,lt),scales:CS(i,64,me,bt)}})(),TS=`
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
`,ES=`
  uniform highp sampler3D uDice;
  uniform highp sampler3D uScales;
  // Soft noise 0..1. The filter of the texture blends the eight corners of a cell.
  float clouds(vec3 p) {
    vec3 cell = floor(p);
    vec3 t = p - cell;
    return textureLod(uDice, (cell + t * t * (3.0 - 2.0 * t) + 0.5) / ${yS}.0, 0.0).r;
  }
  // The block of scales lies askew in the body, so that its repeats never line up on the skin.
  const mat3 ASKEW = mat3(0.71131, 0.40727, -0.57287, -0.24440, 0.90748, 0.34169, 0.65902, -0.10303, 0.74503);
  void addFineScales(vec3 at, float pixel, float perMetre, float height, float amount, inout vec3 slope, out float relief) {
    relief = 0.6;
    float shown = amount * (1.0 - smoothstep(0.22, 0.5, pixel * perMetre));
    if (shown <= 0.0) return;
    vec4 s = textureLod(uScales, ASKEW * at * (perMetre / ${bS}.0), max(0.0, log2(pixel * perMetre * ${xS}.0)));
    slope += ((s.xyz * 2.0 - 1.0) * ASKEW) * (${SS} * height * perMetre * shown);
    relief = mix(0.6, s.w, shown);
  }
`,eC=`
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
`,tC=`
${eC}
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
`,nC=`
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
`,rC=`
#define LAID_OUT
uniform float uHeap;
varying float vPush;
varying vec3 vSettled;
`,iC=e=>e.toFixed(5),aC=({scales:e,stripes:t,stone:n,beakAmount:r,beakTop:i,folds:[a,o]},s=Math.sqrt(e[1][0]*e[2][0]))=>`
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
    float fromTop = ${iC(i)} + 0.009 - 0.45 * sqrt(vHead.z * vHead.z + 0.0004) - vHead.y;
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
  addScales(vRest, pixel, ${iC(e[0][0])}, ${iC(e[0][1])}, scaly.x * (1.0 - 0.85 * face), slope, large);
  addFineScales(vRest + 3.7, pixel, ${iC(e[1][0])}, ${iC(e[1][1])}, scaly.y, slope, small);
  addFineScales(vRest + 9.1, pixel, ${iC(e[2][0])}, ${iC(e[2][1])}, scaly.z, slope, tiny);
  float fine = 0.6;
  addFineScales(vRest + 5.3, pixel, ${iC(s)}, ${iC(.8*e[1][1]*e[1][0]/s)}, fringe, slope, fine);
  ${n?`
  // Where lying down has pulled the skin out of shape, its scales are drawn as they lie.
  float drawn = vPush * smoothstep(0.6, 1.0, uHeap);
  float laidPixel = sqrt(length(dFdx(vSettled)) * length(dFdy(vSettled)));
  if (drawn > 0.01) {
    vec3 again = vec3(0.0);
    vec3 relief;
    addScales(vSettled, laidPixel, ${iC(e[0][0])}, ${iC(e[0][1])}, scaly.x, again, relief.x);
    addFineScales(vSettled + 3.7, laidPixel, ${iC(e[1][0])}, ${iC(e[1][1])}, scaly.y, again, relief.y);
    addFineScales(vSettled + 9.1, laidPixel, ${iC(e[2][0])}, ${iC(e[2][1])}, scaly.z, again, relief.z);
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
    float s = sin(dot(vRest, across) * ${iC(Math.PI/a)} + 5.2 * cloud + 1.6 * patches);
    wrinkle = exp(-s * s * 14.0) * creased * (1.0 - smoothstep(0.2, 0.5, pixel / ${iC(a)}));
    slope += across * (wrinkle * s * ${iC(28*o*Math.PI/a)});
  }

  vec3 hide = mix(uBelly, uBack, smoothstep(-0.7, 0.3, up + 0.5 * (cloud - 0.5)));
  ${t?`
  float wander = 2.2 * (cloud - 0.5) + 0.8 * (patches - 0.5) + 0.7 * sin(vRest.y * 4.0);
  float wave = sin(vRest.x * 9.5 + wander) * 0.5 + 0.5;
  float reach = smoothstep(-0.45, 0.85, up + 0.7 * (patches - 0.5));
  float band = smoothstep(0.86 - 0.5 * reach, 1.0 - 0.36 * reach, wave) * smoothstep(-0.35, 0.05, up);
  band = max(band, 0.8 * smoothstep(0.85, 0.97, up + 0.2 * (patches - 0.5)));
  hide = mix(hide, uStripe, band * ${iC(t)} * (1.0 - 0.75 * face));`:``}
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
  hide = mix(hide, uHorn * mix(0.9, 1.12, grain * (1.0 - smoothstep(0.001, 0.003, pixel))), horny * ${iC(r)});
  hide *= 1.0 - 0.3 * socket;
  ${nC}
  hide *= mix(vec3(0.5, 0.42, 0.36), vec3(1.0), smoothstep(0.05, 0.75, ao));
  hide = mix(hide, vec3(0.012, 0.007, 0.006), max(mouth * 0.93, nostril * 0.96));

  // Raw muscle creeps along the bones, then skin closes over it.
  float edge = vSkin.z + 0.22 * (patches - 0.5) + 0.3 * (cloud - 0.5);
  float raw = 1.0 - smoothstep(0.86, 1.0, edge * (1.0 - step(1.6, vSkin.z)) + 1.6 * step(0.999, uGrow));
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
  diffuseColor.rgb = hide;`,oC=`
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
  }`,sC=K.lights_fragment_begin.replace(`getSpotLightInfo( spotLight, geometryPosition, directLight );`,`$&
    facing = dot(nonPerturbedNormal, directLight.direction);
    #if UNROLLED_LOOP_INDEX >= NUM_SPOT_LIGHT_SHADOWS
      directLight.color *= (1.0 - 0.5 * wrinkle) * (1.0 - 0.85 * under) * saturate(1.5 * facing / max(0.001, dot(normal, directLight.direction)));
    #else
      directLight.color *= mix(0.1, 1.0, smoothstep(-0.05, 0.15, facing));
    #endif`).replace(`IncidentLight directLight;`,`$&
  float facing;
  float under = smoothstep(-0.7, -0.3, vHead.x) * smoothstep(-0.02, -0.1, vHead.y - LIP_LINE) * smoothstep(0.1, -0.5, up);`);function cC(e,t,n,r){let{along:i,up:a,out:o,radius:s}=e,c=new p({color:n.iris,roughness:.35,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:2.5});c.onBeforeCompile=e=>{e.vertexShader=`varying vec3 vBall;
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
      diffuseColor.rgb = mix(mix(iris, white, smoothstep(0.84, 0.92, a)), vec3(0.004), pupil);`)}`};let l=new oe,u=new H(0,1,0),d=dC(e,t,r);for(let e of[-1,1]){let n=new oe;n.position.set(-a,i*t.length,e*(o-s*lC));let r=new tn(new pe(s,40,28),c);r.quaternion.setFromUnitVectors(u,new H(.06,.24,e).normalize()),n.add(r,...[`upper`,`lower`].map(t=>new oe().add(d.mesh(e,t)))),l.add(n)}return d.setOpen(0),{group:l,setOpen:d.setOpen}}var lC=.62,uC={around:72,corner:.8,reach:1.95,cover:1.085,melt:.34,shut:-.13,upper:{open:.66,crease:[.62,.17],depth:.075,fold:.05},lower:{open:-.36,crease:[.42,.3],depth:.045,fold:0},rows:[0,0,.018,.045,.08,.12,.16,.2,.24,.28,.32,.36,.4,.45,.5,.56,.63,.71,.8,.9,1]};function dC({along:e,up:t,out:n,radius:r,skin:i},a,{material:o,skeleton:s,bone:c,light:l,delay:u}){let{around:d,corner:f,reach:p,cover:m,melt:h,shut:g,rows:_}=uC,v=d*_.length,[y,b,x,S,C,w]=[3,3,4,4,4,4].map(e=>new ct(new Float32Array(v*2*e),e)),T={position:y,normal:b,aSkin:x,aHead:S,aHeap:C,aCore:y,aHeapNormal:b,aPush:w,aSettled:w,aFacing:w,skinIndex:new ct(new Uint16Array(v*8).map((e,t)=>t%4?0:c),4),skinWeight:new ct(new Float32Array(v*8).map((e,t)=>t%4?0:1),4)},[E,D]=[0,1].map(e=>(a.end[e]-a.start[e])/a.length),O=n-r*lC,k=m*.9,A=(e,t)=>Math.exp(-((e/t)**2)),j=new Float32Array(v*3),M=n=>{for(let e=0;e<d;e++){let t=e/d*Math.PI*2,a=Math.cos(t),o=Math.sin(t),s=o>=0?uC.upper:uC.lower,c=Math.abs(o),y=f*a,b=g*o*o+s.open*n*c**1.6,S=Math.hypot(p*a-y,p*o-b),w=c**.7,T=s.crease[0]+(s.crease[1]-s.crease[0])*n;for(let t=0;t<_.length;t++){let f=y+(p*a-y)*_[t],g=b+(p*o-b)*_[t],E=_[t]*S,D=Math.hypot(f,g),M=D<k?Math.sqrt(m*m-D*D):Math.sqrt(m*m-k*k)*(1-(D-k)*k/(m*m-k*k)),N=(i(f*r,g*r)-O)/r-.025,P=Math.max(0,h-Math.abs(M-N)),ee=Math.max(M,N)+P*P*.25/h,te=w*A(E-T,.07),F=w*A(E-T-.36,.06),I=Math.hypot(f,g,ee),L=I-s.depth*te-.4*s.depth*F+s.fold*n*c*A(E-T-.19,.13)+.02*A(E-.08,.07);L=t===0?.985:t===1?1.02:Math.max(L,1.02);let R=(e+d*t)*3;j[R]=f/I*L*r,j[R+1]=g/I*L*r,j[R+2]=ee/I*L*r;let ne=l*(1-.75*te-.4*F)*(t<2?.4:1);for(let n=e+d*t;n<2*v;n+=v)x.setXYZW(n,ne,+(t<2),u,0),C.setW(n,ne)}}let o=(e,t)=>((e+d)%d+d*Math.min(_.length-1,Math.max(0,t)))*3;for(let n=0;n<_.length;n++)for(let r=0;r<d;r++){let i=o(r-1,n),s=o(r+1,n),c=o(r,n-1),l=o(r,n+1),u=j[s]-j[i],d=j[s+1]-j[i+1],f=j[s+2]-j[i+2],p=j[l]-j[c],m=j[l+1]-j[c+1],h=j[l+2]-j[c+2],g=m*f-h*d,_=h*u-p*f,x=p*d-m*u,C=Math.hypot(g,_,x)||1,w=o(r,n);for(let n=-1;n<2;n+=2){let r=(n<0?0:v)+w/3,i=e*a.length+j[w],o=t+j[w+1],s=n*(O+j[w+2]);y.setXYZ(r,a.start[0]+E*i-D*o,a.start[1]+D*i+E*o,s),b.setXYZ(r,(E*g-D*_)/C,(D*g+E*_)/C,n*x/C),S.setXYZW(r,i/a.length,o,s,1)}}for(let e of[y,b,x,S,C])e.needsUpdate=!0},N=(e,t)=>{let n=[],[r,i]=[e<0?0:v,d/2];for(let a=0;a<_.length-1;a++)for(let o=0;o<i;o++){let s=t===`upper`?o:o+i,[c,l]=[r+s+d*a,r+(s+1)%d+d*a];e<0?n.push(c,l,c+d,l,l+d,c+d):n.push(c,c+d,l,l,c+d,l+d)}let a=new vt().setIndex(n);for(let[e,t]of Object.entries(T))a.setAttribute(e,t);let c=new fe(a,o);return c.bind(s,new _e),c.frustumCulled=!1,c.receiveShadow=!0,c},P=null;return{mesh:N,setOpen(e){e!==P&&(P=e,M(e))}}}function fC(e,t,n){return new Promise((r,i)=>{let a=new Worker(new URL(new URL(`fleshWorker-D0BN6EVM.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),o,s=new Promise(e=>{o=e});n?.addEventListener(`abort`,()=>{a.terminate(),o(null),i(n.reason)}),a.onmessage=({data:e})=>{e.mesh?r({...e.mesh,heap:s}):(a.terminate(),o(e.heap))},a.onerror=e=>{a.terminate(),o(null),i(Error(e.message||`The body could not be built`))},a.postMessage({segments:e.segments,spikes:e.spikes,limbs:e.limbs,stance:e.stance,options:t})})}function pC(e){let t=[[`hipL`,0],[`hipL`,1],[`shoulderL`,0],[`shoulderL`,1]],n=e=>t.map(([t,n])=>Sc.at(e,t,n)).map(({start:e,end:t})=>Math.atan2(t[1]-e[1],t[0]-e[0])),r=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e)),i=n(e),a=n(Su(e,[],{tailSnaps:!1})(1)).map((e,t)=>r(i[t],e)),o=a.reduce((e,t)=>e+t*t,0);return e=>{let t=n(e).reduce((e,t,n)=>e+r(i[n],t)*a[n],0)/o;return Math.min(1,Math.max(0,t))**2}}var mC=({start:e,end:t,length:n},r=!1)=>new H(...t).sub(new H(...e)).multiplyScalar((r?-1:1)/n),hC=({start:e,end:t})=>{let n=new M;return gS(n,e,t),n.quaternion};function gC(e,t,n=!1){let r=Math.hypot(...(n?e.start:e.end).map((e,n)=>e-t.start[n])),i=({start:e,end:t,across:n=[0,0,1]})=>n.reduce((n,r,i)=>n+r*(t[i]-e[i]),0),a=Math.abs(i(t)-i(e))/t.length;return Math.min(1,Math.max(r/.085,a/.5))}function _C({segments:e},{position:t},n){return[[`spineA`,`tailA`],[`tailA`,`tailB`]].map(([r,i])=>{let a=[r,i].map(t=>e.findIndex(e=>e.id===t)),[o,s]=a.map(t=>e[t]),c=r===`spineA`,l=mC(o,c).add(mC(s)).normalize(),u=s.start,[d,f]=[0,0];for(let e=0;e<n.length;e++){if(n[e]<.5)continue;let r=u.map((n,r)=>t[e*3+r]-n),i=r[0]*l.x+r[1]*l.y+r[2]*l.z,a=Math.hypot(...r);Math.abs(i)>.05||a>.8||(d+=Math.sqrt(a*a-i*i),f++)}return{bones:a,backwards:c,along:l,at:u,radius:f?d/f:.25,turn:hC(o)}})}var vC=/^(femur|tibia|foot|toes|humerus|forearm|hand|fingers)/,yC=class{#e;#t={value:0};#n={value:0};#r=null;#i=0;#a;#o;#s;#c={uBreak:{value:0},uBreakAt:{value:new en},uBreakAlong:{value:new H},uBreakOut:{value:new H},uBreakTear:{value:new H},uBreakBones:{value:new nn}};constructor(e,t,n=`modern`){let r=_S[n],i=e.position.length/3,a=new vt;a.setAttribute(`position`,new ct(e.position,3)),a.setAttribute(`normal`,new ct(e.normal,3)),a.setAttribute(`aCore`,new ct(e.core,3)),a.setAttribute(`skinIndex`,new ct(e.skinIndex,4)),a.setAttribute(`skinWeight`,new ct(e.skinWeight,4)),a.setIndex(new ct(e.index,1)),a.setAttribute(`aHeap`,new ct(new Float32Array(i*4),4)),a.setAttribute(`aHeapNormal`,new ct(new Float32Array(i*3),3)),this.#o=!!r.stone,this.#o&&(a.setAttribute(`aPush`,new ct(new Float32Array(i*4),4)),a.setAttribute(`aSettled`,new ct(new Float32Array(i*4),4)),a.setAttribute(`aFacing`,new ct(new Float32Array(i*4),4)));let o=t.segments.find(e=>e.id===`spineA`).start[0],c=t.segments.findIndex(e=>e.id===`skull`),{start:l,end:d,length:f}=t.segments[c],[p,m]=[(d[0]-l[0])/f,(d[1]-l[1])/f],h=t.segments.map(e=>Number(vC.test(e.bone))),g=new Float32Array(i*4),_=new Float32Array(i*4),v=t.segments.map(e=>Number(e.bone.startsWith(`tail`))),y=new Float32Array(i),b=0;for(let t=0;t<i;t++){let[n,r,i]=[e.position[t*3],e.position[t*3+1],e.position[t*3+2]],[a,s]=[0,0];for(let n=t*4;n<t*4+4;n++)e.skinIndex[n]===c&&(a+=e.skinWeight[n]),s+=h[e.skinIndex[n]]*e.skinWeight[n],y[t]+=v[e.skinIndex[n]]*e.skinWeight[n];let[u,d]=[n-l[0],r-l[1]];_.set([(u*p+d*m)/f,d*p-u*m,i,Math.min(1,a*1.4)],t*4),g.set([e.ao[t],e.claw[t]-e.fold[t]*(1-e.claw[t]),Math.abs(n-o),s],t*4),b=Math.max(b,Math.abs(n-o))}for(let e=0;e<i;e++)g[e*4+2]/=b;a.setAttribute(`aHead`,new ct(_,4)),a.setAttribute(`aSkin`,new ct(g,4)),a.setAttribute(`aTail`,new ct(y,1)),this.#s=_C(t,e,y);let x=gf(t,n),C=t.segments.find(e=>e.id===`neck`);this.material=new u({color:0xffffff,roughness:r.rough}),this.material.customProgramCacheKey=()=>`flesh ${n}`,this.material.onBeforeCompile=e=>{this.#l(e),Object.assign(e.uniforms,{uBack:{value:new he(r.back)},uBelly:{value:new he(r.belly)},uStripe:{value:new he(r.stripe)},uHorn:{value:new he(r.beak)},uDice:{value:wS.dice},uScales:{value:wS.scales},uNeck:{value:new H(...C.end).sub(new H(...C.start)).normalize()}});let t=x.lips.map(([e,t])=>[iC(e),iC(t)]),n=t.slice(1).reduce((e,[n,r],i)=>`mix(${e}, ${r}, clamp((vHead.x - ${t[i][0]}) / ${iC(n-t[i][0])}, 0.0, 1.0))`,t[0][1]);e.fragmentShader=`
        #define EYE vec3(${iC(x.along)}, ${iC(x.up)}, ${iC(x.radius)})
        #define NOSTRIL vec3(${iC(x.nostril.along)}, ${iC(x.nostril.up)}, ${iC(x.nostril.radius)})
        #define SKULL ${iC(f)}
        #define LARGE_SHADE ${r.stone?.6:.78}
        #define MOUTH_FROM ${t[0][0]}
        #define LIP_LINE ${n}
        uniform vec3 uBack; uniform vec3 uBelly; uniform vec3 uStripe; uniform vec3 uHorn; uniform vec3 uNeck;
        uniform float uGrow;
        ${r.stone?rC:``}
        ${eC}
        varying vec3 vRest; varying vec3 vRestNormal; varying vec4 vHead; varying vec4 vSkin;
        ${TS}${ES}${e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
${aC(r)}`).replace(`#include <roughnessmap_fragment>`,`
            float roughnessFactor = mix(roughness + 0.12 - 0.2 * large * small, 0.46, horny * ${iC(r.stone?.2:1)});
            roughnessFactor = mix(mix(roughnessFactor, 0.36, raw), 0.52, torn);`).replace(`#include <normal_fragment_maps>`,oC).replace(`#include <lights_fragment_begin>`,sC).replace(`#include <aomap_fragment>`,`
            reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion(ao, material.diffuseContribution);
            reflectedLight.indirectSpecular *= computeSpecularOcclusion(saturate(dot(geometryNormal, geometryViewDir)), ao, material.roughness);
            reflectedLight.directDiffuse *= mix(0.4, 1.0, smoothstep(0.0, 0.6, ao));
            reflectedLight.directSpecular *= smoothstep(0.0, 0.5, ao);`)}`},this.mesh=new fe(a,this.material),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.customDepthMaterial=new s({depthPacking:de}),this.mesh.customDepthMaterial.onBeforeCompile=e=>this.#l(e),this.group=new oe,this.#e=t.segments.map(()=>new W),this.group.add(this.mesh,...this.#e),this.update(t),this.group.updateMatrixWorld(!0),this.mesh.bind(new S(this.#e)),e.heap?.then(e=>{if(e){for(let[t,n]of[[`aHeap`,e.shift],[`aHeapNormal`,e.slope],[`aPush`,e.push],[`aSettled`,e.settled],[`aFacing`,e.facing]])a.attributes[t]&&n&&(a.attributes[t].array.set(n),a.attributes[t].needsUpdate=!0);this.#r=pC(t),this.#i=performance.now()}});let[w,T]=[0,0];for(let e=0;e<i*4;e+=4){let t=Math.hypot((_[e]-x.along)*f,_[e+1]-x.up)/x.radius;_[e+3]<1||t<1.7||t>2.6||(w+=g[e],T++)}let E=l[0]+p*x.along*f-m*x.up;this.#a=cC(x,t.segments[c],r,{material:this.material,skeleton:this.mesh.skeleton,bone:c,light:T?w/T:1,delay:Math.abs(E-o)/b}),this.#e[c].add(this.#a.group),this.#a.group.visible=!1}#l(e){Object.assign(e.uniforms,{uGrow:this.#t,uHeap:this.#n,...this.#c}),e.vertexShader=`${this.#o?`attribute vec4 aPush;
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
${e.vertexShader.replace(`void main() {`,`${tC}
void main() {
 float heapNow = ${this.#o?`mix(uHeap, smoothstep(0.75, 1.0, uHeap), aFacing.w)`:`uHeap`};
 breakTail();`).replace(`#include <skinnormal_vertex>`,`${K.skinnormal_vertex.replaceAll(`skinWeight`,`tailWeight`)}${this.#o?`
 objectNormal = mix(normalize(objectNormal), aFacing.xyz, heapNow * aSettled.w);`:``}`).replace(`#include <skinning_vertex>`,`${K.skinning_vertex.replaceAll(`skinWeight`,`tailWeight`)}${this.#o?`
 transformed += aPush.xyz * heapNow;
 vPush = aPush.w;
 vSettled = aSettled.xyz;`:``}`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
 objectNormal = mix(objectNormal, aHeapNormal, heapNow${this.#o?` * (1.0 - aSettled.w)`:``}) + breakTilt;`).replace(`#include <begin_vertex>`,`${vS}
 transformed += breakMove * grown;
 vRest = position;
 vHead = aHead;
 vRestNormal = normal;
 vSkin = vec4(mix(aSkin.x, aHeap.w, heapNow), aSkin.y, front, aSkin.w);`)}`}set grow(e){this.#t.value=e,this.#a.group.visible=e>.93}set eyes(e){this.#a.setOpen(e)}set xray(e){this.material.transparent=e,this.material.opacity=e?.28:1,this.material.depthWrite=!e,this.material.needsUpdate=!0}update(e){e.segments.forEach((e,t)=>gS(this.#e[t],e.start,e.end,e.across));let t=Math.min(1,(performance.now()-this.#i)/700);this.#n.value=this.#r?this.#r(e)*t*t*(3-2*t):0,this.#u(e)}#u({segments:e}){let{uBreak:t,uBreakAt:n,uBreakAlong:r,uBreakOut:i,uBreakTear:a,uBreakBones:o}=this.#c;t.value=0;for(let s of this.#s){let[c,l]=s.bones.map(t=>e[t]),u=gC(c,l,s.backwards);if(u<.02||u<t.value)continue;let d=mC(c,s.backwards),f=mC(l),p=d.clone().multiplyScalar(f.dot(d)).sub(f);if(p.lengthSq()<1e-4)continue;p.applyQuaternion(hC(c).invert()).applyQuaternion(s.turn),t.value=u,n.value.set(...s.at,s.radius),r.value.copy(s.along),i.value.copy(p.addScaledVector(s.along,-p.dot(s.along)).normalize());let m=new H(s.along.y,-s.along.x,0).multiplyScalar(s.along.x>0?-1:1);a.value.copy(i.value).addScaledVector(m,1.7).normalize(),o.value.set(...s.bones)}}lows(e){this.update(e),this.group.updateMatrixWorld(!0);let{position:t,skinIndex:n,skinWeight:r}=this.mesh.geometry.attributes,i=new H,a={};for(let o=0;o<t.count;o+=5){let t=0;for(let e=1;e<4;e++)r.getComponent(o,e)>r.getComponent(o,t)&&(t=e);let s=e.segments[n.getComponent(o,t)]?.id;s&&(a[s]=Math.min(a[s]??1/0,this.mesh.getVertexPosition(o,i).y))}return a}dispose(){this.group.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.skeleton.dispose(),this.mesh.customDepthMaterial.dispose(),this.material.dispose(),this.#a.group.traverse(e=>{e.geometry?.dispose(),e.skeleton?.dispose(),e.material?.dispose()})}},bC=`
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
`,xC=`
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
`,SC=`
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
`,CC=`
  {
    vec3 sx = dFdx(-vViewPosition);
    vec3 sy = dFdy(-vViewPosition);
    vec3 r1 = cross(sy, normal);
    vec3 r2 = cross(normal, sx);
    float det = dot(sx, r1) * faceDirection;
    vec3 slope = sign(det) * (dFdx(boneHeight) * r1 + dFdy(boneHeight) * r2);
    normal = normalize(abs(det) * normal - slope);
  }
`,wC=class extends u{get surface(){return xC}onBeforeCompile(e){e.vertexShader=`varying vec3 vBone;
${e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 vBone = position;`)}`,e.fragmentShader=bC+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
${this.surface}`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
 roughnessFactor = clamp(roughnessFactor + boneRough, 0.2, 1.0);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
${CC}`)}customProgramCacheKey(){return this.surface}},TC=class extends wC{get surface(){return SC}};function EC(){return new wC({color:6441530,roughness:.5,vertexColors:!0})}function ew(){return new TC({color:0x9a6a3e,roughness:.42,vertexColors:!0})}var tw={torso:[`spineA`,`spineB`],head:[`neck`,`skull`],tail:[`tailA`,`tailB`,`tailC`],leg:[`femur`,`tibia`,`foot`,`toes`],arm:[`humerus`,`forearm`,`hand`,`fingers`],spike:[]},nw=/^(scapula|coracoid)/,rw=new Set([`leg`,`arm`,`spike`]),iw={torso:[`spine`,.2,2.7],tail:[`tailBase`,-3.3,2.5],head:[`neckBase`,3.4,2.6],legA:[`hipL`,-3.6,4.3],legB:[`hipR`,-2.1,4.3],armA:[`shoulderL`,2.2,4.4],armB:[`shoulderR`,3.5,4.4],spikeA:[`thumbL`,1.4,3.1],spikeB:[`thumbR`,.4,4.6]},aw={wide:{round:0,tail:[-2.6,1.9,-28],legA:[-2.1,3.35,-20],legB:[-.95,3.75,-8],spikeA:[-.25,3.95,0],torso:[.45,2.3,4],spikeB:[.3,3.95,0],armA:[.95,3.8,8],armB:[1.85,3.55,18],head:[3.15,2,30]},tall:{round:38,tail:[-1.75,2.6,-62],legA:[-1.55,4.35,-12],legB:[-.4,4.7,-4],spikeA:[-1.1,5.85,0],torso:[.5,2.7,6],spikeB:[.35,6,0],armA:[.85,4.75,6],armB:[1.75,4.45,14],head:[2.35,3,58]}},ow=.035,sw=.8,cw=new ce,lw=Math.PI/180,uw=new H(0,1,0),dw=.15,fw=8012562,pw=.18,mw=.25,hw=.35;function gw(e,t=!1){let n=Math.min(1,Math.max(0,e/pw));return t||n===1?1-n*n*(3-2*n):Math.exp(-5*n)*(Math.cos(5.2*n)+5/5.2*Math.sin(5.2*n))*(1-n**4)}var _w=.35,vw=.02,yw=(e,t)=>Math.abs(bw(e)[1]-bw(t)[1])>vw,bw=({segments:e})=>e.find(({id:e})=>e===`spineA`).start;function xw(e,t,n){if(n>=1)return t;let r=(e,t)=>e.map((e,r)=>e+(t[r]-e)*n),i=bw(e).map((e,r)=>(e-bw(t)[r])*(1-n)),a=[],o=(e,t)=>e.every((e,n)=>Math.abs(e-t[n])<1e-6);return t.segments.forEach((n,s)=>{let c=e.segments.find(({id:e})=>e===n.id);if(!c){a.push({...n,start:n.start.map((e,t)=>e+i[t]),end:n.end.map((e,t)=>e+i[t])});return}let l=t.segments.findIndex(({end:e},t)=>t<s&&o(e,n.start)),u=l<0?r(c.start,n.start):a[l].end,d=r(c.end.map((e,t)=>e-c.start[t]),n.end.map((e,t)=>e-n.start[t])),f=Math.hypot(...d);a.push({...n,start:u,end:u.map((e,t)=>e+d[t]/f*n.length)})}),{...t,segments:a}}function Sw(e,t){let{x:n,y:r,z:i,w:a}=e,o=Math.atan2(Math.hypot(n,r,i),Math.abs(a));return o<1e-7?new ce:new ce().setFromAxisAngle(new H(n,r,i).multiplyScalar(a<0?-1:1).normalize(),2*o*t)}var Cw=e=>/[LR]$/.test(e)?e.at(-1):``,ww=({group:e})=>e.children.map(e=>({at:e.position.clone(),turn:e.quaternion.clone()}));function Tw(e){return new Promise(t=>{let n=new Worker(new URL(new URL(`boneWorker-LGFZ7NIt.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),r=({data:e})=>{n.terminate(),e&&function(e){for(let[t,n]of e)cS.has(t)||cS.set(t,a7(n))}(e),t()};n.onmessage=r,n.onerror=r,n.postMessage(e)})}var Ew=class{group=new oe;#e=new Map;#t=new Map;#n=null;#r=null;#i=null;arc=null;constructor(e){let t=EC(),n=ew(),r=(e,t,n)=>{let r=new tn(e,t);return r.castShadow=!0,r.receiveShadow=!0,n.add(r),r},i=t=>e.segments.find(e=>e.bone===t),a=(e,n)=>r(pS(Math.hypot(...e.end.map((t,n)=>t-e.start[n])),e.widths),t,n);for(let[o,{kind:s}]of Object.entries(mu)){let c=new oe;c.userData.piece=o;let l=new Map(tw[s].map(e=>[e,r(fS(i(e)),t,c)])),u=new Map;if(s===`torso`)for(let t of il(e))nw.test(t.id)&&u.set(t.id,a(t,c));let d=s===`spike`?r(mS(_c),n,c):null;this.#e.set(o,{id:o,kind:s,group:c,bones:l,struts:u,tip:d,centre:new H}),this.group.add(c)}for(let t of il(e))nw.test(t.id)||this.#t.set(t.id,a(t,this.group));this.group.position.y=ow,this.#r=e,this.update(e,{});for(let e of this.#e.values())e.floor={position:e.group.position.clone(),turn:e.group.quaternion.clone()},e.arrival=1}arrive(e,t){this.#e.get(e).arrival=t}comeFrom(e){for(let[t,[n,r]]of Object.entries(e)){let[,e,i]=iw[t];this.#e.get(t).floor.position.add({x:n-e,y:0,z:r-i})}}hold(e){let{group:t}=this.#e.get(e);return t.updateMatrix(),t.children.map(e=>({at:e.position.clone().applyMatrix4(t.matrix),turn:t.quaternion.clone().multiply(e.quaternion)}))}release(e,{held:t=this.hold(e),calm:n=!1}={}){this.#e.get(e).falling={held:t,calm:n,time:0}}tick(e){for(let t of this.#e.values())t.falling?.seat&&(t.falling.time+=e,this.#a(t),t.falling.time>=.18&&(t.falling=null));this.#i?.fading&&(this.#i.share-=e/mw,this.highlight(this.#i.share>0?this.#i.id:null,this.#i.share),this.#i&&(this.#i.fading=!0))}swing(e,t,n,r=!1){let i=this.#e.get(e);i.falling={held:t,calm:r,time:n,seat:ww(i)},this.#a(i),i.falling=null}#a({group:e,falling:t}){let{seat:n,calm:r,time:i}=t,a=n[0];t.held??=n.map(({at:e,turn:t})=>({at:uw.clone().applyQuaternion(a.turn).multiplyScalar(hw).add(e),turn:t}));let{held:o}=t,s=gw(i,r),c=o[0].turn.clone().multiply(a.turn.clone().invert()),l=c.clone().invert();e.quaternion.copy(Sw(c,s)),e.position.copy(a.at).lerp(o[0].at,s).sub(a.at.clone().applyQuaternion(e.quaternion)),e.children.forEach((e,t)=>{let r=o[t].at.clone().sub(o[0].at).applyQuaternion(l).add(a.at);e.position.copy(n[t].at).lerp(r,s),e.quaternion.copy(Sw(l.clone().multiply(o[t].turn).multiply(n[t].turn.clone().invert()),s)).multiply(n[t].turn)}),e.updateMatrixWorld(!0)}update(e,t){this.#n=e,this.group.updateMatrixWorld(!0);let n=Object.fromEntries(Object.entries(t).map(([e,t])=>[t,e])),r=new Map(il(e).map(e=>[e.id,e]));for(let[e,t]of this.#t)gS(t,r.get(e).start,r.get(e).end,r.get(e).across);for(let t of this.#e.values()){let i=n[t.id],a=i??iw[t.id][0],o=t.kind===`leg`||t.kind===`arm`;[...t.bones].forEach(([t,n],r)=>{let s=o?Sc.at(i?e:this.#r,a,r):e.segments.find(e=>e.id===t+Cw(a));gS(n,s.start,s.end,s.across)});for(let[e,n]of t.struts)gS(n,r.get(e).start,r.get(e).end,r.get(e).across);if(t.tip){let{at:n,direction:r}=e.spikes.find(e=>e.id===el[a]);gS(t.tip,n,n.map((e,t)=>e+r[t]))}if(t.group.position.set(0,0,0),t.group.rotation.set(0,0,0),t.grab=null,t.falling&&(i?t.falling.seat=ww(t):t.falling=null),t.falling&&this.#a(t),!i)this.#o(t);else if(t.arrival<1){let e=t.arrival*t.arrival*(3-2*t.arrival);t.group.position.copy(t.floor.position).multiplyScalar(1-e),t.group.position.y+=Math.sin(e*Math.PI)*sw,t.group.quaternion.copy(t.floor.turn).slerp(cw,e)}}this.group.updateMatrixWorld(!0)}#o(e){let[,t,n]=iw[e.id];if(rw.has(e.kind)&&(e.group.rotation.x=-Math.PI/2),this.arc){let{round:r,[e.id]:[i,a,o]}=aw[this.arc],s=r*lw;[t,n]=[i*Math.cos(s)+a*Math.sin(s),a*Math.cos(s)-i*Math.sin(s)],e.group.quaternion.premultiply(new ce().setFromAxisAngle(uw,s+o*lw))}e.group.updateMatrixWorld(!0);let r=new gt().setFromObject(e.group),i=r.getCenter(new H);e.group.position.set(t-i.x,ow-r.min.y,n-i.z),e.centre.set(t,e.group.position.y+i.y,n),e.grab=r.translate(e.group.position).expandByScalar(dw)}grabLoose(e){let t=null,n=new H;for(let{id:r,grab:i}of this.#e.values()){if(!i||!e.intersectBox(i,n))continue;let a=this.arc?e.distanceToPoint(this.#e.get(r).centre):n.distanceTo(e.origin);(!t||a<t.distance)&&(t={id:r,distance:a})}return t?.id??null}get looseBoxes(){return[...this.#e.values()].filter(({grab:e,group:t})=>e&&t.visible).map(({grab:e})=>e)}centreOf(e){return this.#e.get(e).centre}pointOn(e){let t=this.#e.get(e);return t.grab?t.centre:(t.tip??t.group).localToWorld(new H(0,_c.length/2,0))}jointOf(e){let{group:t,kind:n}=this.#e.get(e),r=iw[e][0];return t.updateWorldMatrix(!0,!1),n===`leg`||n===`arm`?t.localToWorld(new H(...Sc.at(this.#r,r).start)):t.localToWorld(this.socketPosition(r).sub(this.group.position))}moveBy(e,t){let n=this.#e.get(e);n.group.position.add(t),n.centre.add(t)}setVisible(e,t){this.#e.get(e).group.visible=t}set bonesVisible(e){for(let t of this.#t.values())t.visible=e;for(let{bones:t,struts:n}of this.#e.values())for(let r of[...t.values(),...n.values()])r.visible=e}highlight(e,t=1){this.#i=e?{id:e,share:t,fading:!1}:null;for(let{id:n,group:r}of this.#e.values())r.scale.setScalar(1),r.traverse(r=>{r.isMesh&&(r.userData.base??=r.material,r.material=r.userData.base,n===e&&(r.userData.lit??=r.userData.base.clone(),r.material=r.userData.lit,r.material.emissive.set(fw).multiplyScalar(t)))})}dim(){this.#i&&(this.#i.fading=!0)}socketPosition(e){let t=e=>this.#n.segments.find(t=>t.id===e).start,n=e=>this.#n.spikes.find(t=>t.id===e).at,r={spine:()=>t(`spineA`),tailBase:()=>t(`tailA`),hipL:()=>Sc.at(this.#n,`hipL`).start,hipR:()=>Sc.at(this.#n,`hipR`).start,neckBase:()=>t(`neck`),shoulderL:()=>Sc.at(this.#n,`shoulderL`).start,shoulderR:()=>Sc.at(this.#n,`shoulderR`).start,...Object.fromEntries(Ec.map(e=>[e,()=>n(el[e])]))}[e]();return new H(...r).add(this.group.position)}},eT=1.25,tT=1200,nT=.08,rT=1.28,iT={height:.15,padding:.07,gap:.05,text:.054},aT={title:{size:.088,color:`#f1e6d3`,after:.03},text:{size:.054,color:`#f1e6d3`,after:.03},accent:{size:.05,color:`#e8954a`,after:.03},fact:{size:.046,color:`#f1e6d3`,after:.018},note:{size:.04,color:`#c9b592`,after:.01}},oT=e=>`${Math.round(e*tT)}px Georgia, serif`;function sT(e,t,n){let r=[],i=``;for(let a of e.split(/\s+/)){let e=i?`${i} ${a}`:a;i&&n(e)>t?(r.push(i),i=a):i=e}return i&&r.push(i),r}var cT=class{group=new oe;height=0;#e=[];#t=document.createElement(`canvas`);#n;#r;#i=new B(1,1);#a=new V({color:0xffffff,transparent:!0,opacity:.22,depthWrite:!1,fog:!1,toneMapped:!1});constructor(){this.#n=new tn(this.#i,new V({fog:!1,toneMapped:!1}));let e=e=>new Ct(.012,.012,1,10).translate(e*eT*.42,.5,-.02);this.#r=new tn(vf([e(-1),e(1)]),new u({color:7167045,roughness:.6})),this.group.add(this.#n,this.#r)}setContent({lines:e,buttons:t=[]}){let n=this.#t.getContext(`2d`),r=e=>t=>(n.font=oT(e),n.measureText(t).width/tT),i=nT,a=[];for(let{style:t,text:n}of e){let{size:e,color:o,after:s}=aT[t];for(let t of sT(n,eT-2*nT,r(e)))a.push({text:t,size:e,color:o,y:i+e}),i+=e*rT;i+=s}for(let{glow:e}of this.#e)e.removeFromParent();let o=nT,s=i+.02;this.#e=t.map(e=>{let t=r(iT.text)(e.label)+2*iT.padding;o>nT&&o+t>1.17&&(o=nT,s+=iT.height+iT.gap);let n={...e,x:o,y:s,width:t};return o+=t+iT.gap,n}),this.height=(t.length?s+iT.height:i)+nT;for(let e of this.#e)e.glow=new tn(this.#i,this.#a),e.glow.name=`button:${e.id}`,e.glow.position.set(e.x+e.width/2-eT/2,this.height/2-e.y-iT.height/2,.004),e.glow.scale.set(e.width,iT.height,1),e.glow.visible=!1,this.group.add(e.glow);this.#t.width=eT*tT,this.#t.height=Math.ceil(this.height*tT),n.fillStyle=`#1d1814`,n.fillRect(0,0,this.#t.width,this.#t.height),n.strokeStyle=`#6d5c45`,n.lineWidth=10,n.strokeRect(5,5,this.#t.width-10,this.#t.height-10);for(let e of a)n.font=oT(e.size),n.fillStyle=e.color,n.fillText(e.text,nT*tT,e.y*tT);for(let e of this.#e)n.fillStyle=e.primary?`#d9822b`:`#2a231c`,n.fillRect(e.x*tT,e.y*tT,e.width*tT,iT.height*tT),n.strokeStyle=e.primary?`#d9822b`:`#c9b592`,n.lineWidth=4,n.strokeRect(e.x*tT,e.y*tT,e.width*tT,iT.height*tT),n.font=oT(iT.text),n.fillStyle=e.primary?`#14110e`:`#f1e6d3`,n.fillText(e.label,(e.x+iT.padding)*tT,(e.y+iT.height/2+iT.text*.34)*tT);this.#n.material.map?.dispose();let c=new Se(this.#t);c.colorSpace=v,c.anisotropy=8,this.#n.material.map=c,this.#n.material.needsUpdate=!0,this.#n.scale.set(eT,this.height,1)}mount({x:e,y:t,z:n,yaw:r,scale:i=1,hangs:a=!1}){this.group.position.set(e,t,n),this.group.rotation.set(0,r,0),this.group.scale.setScalar(i),this.#r.position.y=a?this.height/2:-t/i,this.#r.scale.y=a?3:t/i}hit(e){let t=e.clone().applyMatrix4(this.group.matrix.clone().invert());if(t.origin.z<=0||t.direction.z>=0)return null;let n=t.at(-t.origin.z/t.direction.z,new H),[r,i]=[n.x+eT/2,this.height/2-n.y];if(r<0||r>eT||i<0||i>this.height)return null;let a=this.#e.find(e=>r>=e.x&&r<=e.x+e.width&&i>=e.y&&i<=e.y+iT.height);return{point:n.applyMatrix4(this.group.matrix),button:a?.id??null}}hover(e){for(let t of this.#e)t.glow.visible=t.id===e}},lT=(function(){let e=typeof document<`u`&&document.createElement(`link`).relList;return e&&e.supports&&e.supports(`modulepreload`)?`modulepreload`:`preload`})(),uT=function(e,t){return new URL(e,t).href},dT={},fT={},pT=function(e){return e.pathname.endsWith(`.css`)},mT=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},hT=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=uT(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=pT(i);return mT(dT,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?fT[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:lT,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete fT[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(fT[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};export{fc as $,v2 as A,pu as B,d3 as C,v4 as D,x4 as E,Sf as F,el as G,hc as H,Cf as I,rl as J,Ec as K,Su as L,ip as M,np as N,e4 as O,vf as P,K as Q,_u as R,Tx as S,t4 as T,Sc as U,lu as V,_c as W,nl as X,ol as Y,sr as Z,i8 as _,Ew as a,dx as b,yw as c,yC as d,fC as f,pS as g,mS as h,_w as i,_v as j,e1 as k,EC as l,gS as m,cT as n,Tw as o,fS as p,il as q,pw as r,xw as s,hT as t,ew as u,l5 as v,n4 as w,l8 as x,c8 as y,mu as z};